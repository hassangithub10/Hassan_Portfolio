import { BUDGETS, PROJECT_TYPES } from "./site";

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

/** Strip ASCII control characters and collapse excessive whitespace. */
export function sanitizeText(value: unknown, maxLength = 2000): string {
    if (typeof value !== "string") return "";
    return value
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
        .trim()
        .slice(0, maxLength);
}

export function validateContactInquiry(raw: unknown): ContactValidationResult {
    if (!raw || typeof raw !== "object") {
        return { valid: false, errors: { message: "Invalid request payload." } };
    }

    const input = raw as Record<string, unknown>;
    const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};

    // Honeypot check (bots fill hidden `website` field)
    const website = sanitizeText(input.website, 200);
    if (website.length > 0) {
        return { valid: false, errors: { website: "Spam check failed." } };
    }

    const name = sanitizeText(input.name, 100);
    if (name.length < 2) {
        errors.name = "Please enter your name (at least 2 characters).";
    }

    const email = sanitizeText(input.email, 160).toLowerCase();
    if (!EMAIL_RE.test(email)) {
        errors.email = "Please enter a valid email address.";
    }

    const rawType = sanitizeText(input.projectType, 80);
    const projectType = PROJECT_TYPES.includes(rawType) ? rawType : PROJECT_TYPES[0];

    const rawBudget = sanitizeText(input.budget, 80);
    const budget = rawBudget && BUDGETS.includes(rawBudget) ? rawBudget : "Let's discuss";

    const timeline = sanitizeText(input.timeline, 80) || "Flexible";

    const message = sanitizeText(input.message, 2000);
    if (message.length < 10) {
        errors.message = "Please share a brief overview of your project (at least 10 characters).";
    }

    const recaptchaToken = sanitizeText(input.recaptchaToken, 2048) || undefined;

    if (Object.keys(errors).length > 0) {
        return { valid: false, errors };
    }

    return {
        valid: true,
        errors: {},
        data: {
            name,
            email,
            projectType,
            budget,
            timeline,
            message,
            recaptchaToken,
        },
    };
}
