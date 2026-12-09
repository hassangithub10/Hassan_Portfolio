import { BUDGETS, PROJECT_TYPES, SITE, TIMELINES } from "./site";

export interface ContactInquiryInput {
    name: string;
    email: string;
    projectType: string;
    budget: string;
    timeline: string;
    message: string;
    website?: string; // honeypot
    recaptchaToken?: string;
}

export interface ContactValidationResult {
    valid: boolean;
    errors: Partial<Record<keyof ContactInquiryInput, string>>;
    data?: Omit<ContactInquiryInput, "website">;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 160;
const MAX_MESSAGE_LENGTH = 2000;

/** Strip ASCII control characters and trim surrounding whitespace without hiding length violations. */
export function sanitizeText(value: unknown): string {
    if (typeof value !== "string") return "";
    return value
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
        .trim();
}

export function validateContactInquiry(raw: unknown): ContactValidationResult {
    if (!raw || typeof raw !== "object") {
        return { valid: false, errors: { message: "Invalid request payload." } };
    }

    const input = raw as Record<string, unknown>;
    const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};

    // Honeypot check (automated bots populate hidden `website` field)
    const website = sanitizeText(input.website);
    if (website.length > 0) {
        return { valid: false, errors: { website: "Spam protection triggered." } };
    }

    const name = sanitizeText(input.name);
    if (name.length < 2) {
        errors.name = "Please enter your name (at least 2 characters).";
    } else if (name.length > MAX_NAME_LENGTH) {
        errors.name = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
    }

    const email = sanitizeText(input.email).toLowerCase();
    if (!EMAIL_RE.test(email) || email.length > MAX_EMAIL_LENGTH) {
        errors.email = "Please enter a valid email address.";
    }

    const rawType = sanitizeText(input.projectType);
    if (!PROJECT_TYPES.includes(rawType as (typeof PROJECT_TYPES)[number])) {
        errors.projectType = "Please select a valid service option.";
    }

    const rawBudget = sanitizeText(input.budget);
    if (!BUDGETS.includes(rawBudget as (typeof BUDGETS)[number])) {
        errors.budget = "Please select an estimated budget range.";
    }

    const rawTimeline = sanitizeText(input.timeline);
    if (!TIMELINES.includes(rawTimeline as (typeof TIMELINES)[number])) {
        errors.timeline = "Please select a target timeline.";
    }

    const message = sanitizeText(input.message);
    if (message.length < 10) {
        errors.message = "Please share a brief overview of your project (at least 10 characters).";
    } else if (message.length > MAX_MESSAGE_LENGTH) {
        errors.message = `Project brief must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
    }

    const rawToken = sanitizeText(input.recaptchaToken);
    const recaptchaToken = rawToken ? rawToken.slice(0, 2048) : undefined;

    if (Object.keys(errors).length > 0) {
        return { valid: false, errors };
    }

    return {
        valid: true,
        errors: {},
        data: {
            name,
            email,
            projectType: rawType,
            budget: rawBudget,
            timeline: rawTimeline,
            message,
            recaptchaToken,
        },
    };
}

export function formatInquiryBrief(data: Omit<ContactInquiryInput, "website" | "recaptchaToken">): string {
    return [
        data.message,
        "",
        "---",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Service: ${data.projectType}`,
        `Budget: ${data.budget}`,
        `Timeline: ${data.timeline}`,
    ].join("\n");
}

export function buildMailtoUrl(data: Omit<ContactInquiryInput, "website" | "recaptchaToken">): string {
    const subject = `[Project Inquiry] ${data.projectType} — ${data.name}`;
    const body = formatInquiryBrief(data);
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
