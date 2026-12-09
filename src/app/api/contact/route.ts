import { NextRequest, NextResponse } from "next/server";
import { verifyRecaptchaServer } from "@/lib/recaptcha";
import { SITE } from "@/lib/site";
import { validateContactInquiry } from "@/lib/validation";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const existing = rateBuckets.get(ip);
    if (!existing || now > existing.resetAt) {
        rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
        return false;
    }
    if (existing.count >= RATE_MAX_REQUESTS) {
        return true;
    }
    existing.count += 1;
    return false;
}

function buildMailtoUrl(data: {
    name: string;
    email: string;
    projectType: string;
    budget: string;
    timeline: string;
    message: string;
}) {
    const subject = `[Project Inquiry] ${data.projectType} — ${data.name}`;
    const body = [
        data.message,
        "",
        "---",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Service: ${data.projectType}`,
        `Budget: ${data.budget}`,
        `Timeline: ${data.timeline}`,
    ].join("\n");
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function POST(req: NextRequest) {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

    if (isRateLimited(ip)) {
        return NextResponse.json(
            { ok: false, message: "Too many requests. Please wait a minute or email directly." },
            { status: 429 }
        );
    }

    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ ok: false, message: "Invalid JSON request body." }, { status: 400 });
    }

    const validation = validateContactInquiry(body);
    if (!validation.valid || !validation.data) {
        return NextResponse.json(
            {
                ok: false,
                message: "Please check the highlighted fields.",
                errors: validation.errors,
            },
            { status: 422 }
        );
    }

    const { data } = validation;

    if (process.env.RECAPTCHA_SECRET_KEY) {
        const verification = await verifyRecaptchaServer(data.recaptchaToken);
        if (!verification.success || (verification.score !== undefined && verification.score < 0.5)) {
            return NextResponse.json(
                { ok: false, message: "Security check failed. Please try again or email directly." },
                { status: 403 }
            );
        }
    }

    const endpoint = process.env.FORM_ENDPOINT || SITE.formEndpoint;
    if (endpoint) {
        try {
            const upstream = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    projectType: data.projectType,
                    budget: data.budget,
                    timeline: data.timeline,
                    message: data.message,
                }),
            });

            if (!upstream.ok) {
                return NextResponse.json(
                    {
                        ok: true,
                        delivered: false,
                        fallbackMailto: buildMailtoUrl(data),
                        message: "Opening your email app so your inquiry reaches me directly.",
                    },
                    { status: 200 }
                );
            }

            return NextResponse.json(
                {
                    ok: true,
                    delivered: true,
                    message: `Thanks ${data.name}! Your inquiry has been sent — I'll reply ${SITE.replyTime}.`,
                },
                { status: 200 }
            );
        } catch {
            return NextResponse.json(
                {
                    ok: true,
                    delivered: false,
                    fallbackMailto: buildMailtoUrl(data),
                    message: "Opening your email app so your inquiry reaches me directly.",
                },
                { status: 200 }
            );
        }
    }

    return NextResponse.json(
        {
            ok: true,
            delivered: false,
            fallbackMailto: buildMailtoUrl(data),
            message: "Opening your email app with your project brief pre-filled.",
        },
        { status: 200 }
    );
}
