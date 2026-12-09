"use client";

import { useState, type FormEvent } from "react";
import { executeRecaptcha } from "@/lib/recaptcha";
import { BUDGETS, PROJECT_TYPES, SITE, TIMELINES } from "@/lib/site";
import {
    buildMailtoUrl,
    formatInquiryBrief,
    validateContactInquiry,
    type ContactInquiryInput,
} from "@/lib/validation";

type SubmitStatus = "idle" | "submitting" | "success" | "mailto" | "error";

export default function InquiryForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
    const [budget, setBudget] = useState<string>(BUDGETS[1]);
    const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
    const [message, setMessage] = useState("");
    const [website, setWebsite] = useState(""); // honeypot
    const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactInquiryInput, string>>>({});
    const [status, setStatus] = useState<SubmitStatus>("idle");
    const [feedback, setFeedback] = useState("");
    const [fallbackBrief, setFallbackBrief] = useState("");
    const [fallbackMailto, setFallbackMailto] = useState("");
    const [briefCopied, setBriefCopied] = useState(false);

    const clearFieldError = (field: keyof ContactInquiryInput) => {
        if (!fieldErrors[field]) return;
        setFieldErrors((prev) => {
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const copyBrief = async () => {
        if (!fallbackBrief) return;
        try {
            await navigator.clipboard.writeText(fallbackBrief);
            setBriefCopied(true);
            window.setTimeout(() => setBriefCopied(false), 2400);
        } catch {
            setFeedback(`Please copy or email your brief directly to ${SITE.email}.`);
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFeedback("");
        setBriefCopied(false);

        const clientCheck = validateContactInquiry({
            name,
            email,
            projectType,
            budget,
            timeline,
            message,
            website,
        });

        if (!clientCheck.valid || !clientCheck.data) {
            setFieldErrors(clientCheck.errors);
            setStatus("error");
            setFeedback(
                clientCheck.errors.website
                    ? "Unable to submit this form right now. Please email directly below."
                    : "Please check the highlighted fields before sending."
            );
            return;
        }

        const cleanData = clientCheck.data;
        setFieldErrors({});
        setStatus("submitting");

        const brief = formatInquiryBrief(cleanData);
        const mailtoUrl = buildMailtoUrl(cleanData);
        setFallbackBrief(brief);
        setFallbackMailto(mailtoUrl);

        if (SITE.formEndpoint) {
            try {
                const recaptchaToken = (await executeRecaptcha("contact_inquiry")) ?? undefined;
                const res = await fetch(SITE.formEndpoint, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        name: cleanData.name,
                        email: cleanData.email,
                        projectType: cleanData.projectType,
                        budget: cleanData.budget,
                        timeline: cleanData.timeline,
                        message: cleanData.message,
                        ...(recaptchaToken ? { "g-recaptcha-response": recaptchaToken } : {}),
                    }),
                });

                if (res.ok) {
                    setStatus("success");
                    setFeedback(`Thanks ${cleanData.name}! Your inquiry has been sent — I will reply ${SITE.replyTime}.`);
                    setName("");
                    setEmail("");
                    setMessage("");
                    return;
                }
            } catch {
                // Fall through to static mailto + clipboard fallback
            }
        }

        setStatus("mailto");
        setFeedback("Opening your email app with your brief pre-filled. If nothing opens, copy the brief or email directly.");
        window.location.href = mailtoUrl;
    };

    return (
        <form onSubmit={handleSubmit} className="inquiry-card" noValidate>
            {/* Honeypot field for bot filtering */}
            <div className="tp-sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                />
            </div>

            <div className="tp-form-grid">
                <div className="inquiry-field">
                    <label htmlFor="inquiry-name" className="inquiry-label">
                        Your name *
                    </label>
                    <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        placeholder="e.g. Sarah Ahmed"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            clearFieldError("name");
                        }}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "inquiry-name-error" : undefined}
                        className="inquiry-input"
                    />
                    {fieldErrors.name && (
                        <p id="inquiry-name-error" className="inquiry-error">
                            {fieldErrors.name}
                        </p>
                    )}
                </div>

                <div className="inquiry-field">
                    <label htmlFor="inquiry-email" className="inquiry-label">
                        Work email *
                    </label>
                    <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        maxLength={160}
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError("email");
                        }}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "inquiry-email-error" : undefined}
                        className="inquiry-input"
                    />
                    {fieldErrors.email && (
                        <p id="inquiry-email-error" className="inquiry-error">
                            {fieldErrors.email}
                        </p>
                    )}
                </div>
            </div>

            <fieldset className="tp-fieldset">
                <legend className="inquiry-label">What service do you need?</legend>
                <div className="tp-chip-group" role="radiogroup" aria-label="Service type">
                    {PROJECT_TYPES.map((type) => {
                        const selected = projectType === type;
                        return (
                            <button
                                key={type}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => {
                                    setProjectType(type);
                                    clearFieldError("projectType");
                                }}
                                data-selected={selected ? "" : undefined}
                                className="inquiry-chip"
                            >
                                {type}
                            </button>
                        );
                    })}
                </div>
                {fieldErrors.projectType && <p className="inquiry-error">{fieldErrors.projectType}</p>}
            </fieldset>

            <div className="tp-form-grid tp-fieldset">
                <fieldset className="tp-fieldset-inner">
                    <legend className="inquiry-label">Estimated budget</legend>
                    <div className="tp-chip-group" role="radiogroup" aria-label="Estimated budget">
                        {BUDGETS.map((b) => {
                            const selected = budget === b;
                            return (
                                <button
                                    key={b}
                                    type="button"
                                    role="radio"
                                    aria-checked={selected}
                                    onClick={() => {
                                        setBudget(b);
                                        clearFieldError("budget");
                                    }}
                                    data-selected={selected ? "" : undefined}
                                    className="inquiry-chip"
                                >
                                    {b}
                                </button>
                            );
                        })}
                    </div>
                    {fieldErrors.budget && <p className="inquiry-error">{fieldErrors.budget}</p>}
                </fieldset>

                <fieldset className="tp-fieldset-inner">
                    <legend className="inquiry-label">Target timeline</legend>
                    <div className="tp-chip-group" role="radiogroup" aria-label="Target timeline">
                        {TIMELINES.map((t) => {
                            const selected = timeline === t;
                            return (
                                <button
                                    key={t}
                                    type="button"
                                    role="radio"
                                    aria-checked={selected}
                                    onClick={() => {
                                        setTimeline(t);
                                        clearFieldError("timeline");
                                    }}
                                    data-selected={selected ? "" : undefined}
                                    className="inquiry-chip"
                                >
                                    {t}
                                </button>
                            );
                        })}
                    </div>
                    {fieldErrors.timeline && <p className="inquiry-error">{fieldErrors.timeline}</p>}
                </fieldset>
            </div>

            <div className="inquiry-field tp-fieldset">
                <label htmlFor="inquiry-message" className="inquiry-label">
                    Project brief *
                </label>
                <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    required
                    maxLength={2000}
                    placeholder="Tell me about your business, goals, and any reference links..."
                    value={message}
                    onChange={(e) => {
                        setMessage(e.target.value);
                        clearFieldError("message");
                    }}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "inquiry-message-error" : undefined}
                    className="inquiry-input inquiry-textarea"
                />
                {fieldErrors.message && (
                    <p id="inquiry-message-error" className="inquiry-error">
                        {fieldErrors.message}
                    </p>
                )}
            </div>

            <div className="tp-form-actions">
                <button type="submit" disabled={status === "submitting"} className="tp-submit-btn">
                    {status === "submitting" ? "Sending brief..." : "Send project inquiry"}
                    <span aria-hidden="true">↗</span>
                </button>
                <span className="tp-form-note">Fixed quote · No obligation</span>
            </div>

            {feedback && (
                <div
                    role="status"
                    aria-live="polite"
                    className={`tp-form-feedback ${status === "error" ? "is-error" : ""}`}
                >
                    <p>{feedback}</p>
                    {status === "mailto" && (
                        <div className="tp-fallback-actions">
                            <a href={fallbackMailto} className="tp-button">
                                Open email app
                            </a>
                            <button type="button" onClick={copyBrief} className="tp-button">
                                {briefCopied ? "Brief copied" : "Copy project brief"}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </form>
    );
}
