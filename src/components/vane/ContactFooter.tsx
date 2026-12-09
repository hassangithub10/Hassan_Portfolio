"use client";

import { useEffect, useState, type FormEvent } from "react";
import { executeRecaptcha } from "@/lib/recaptcha";
import { BUDGETS, PROJECT_TYPES, TIMELINES } from "@/lib/site";
import { validateContactInquiry } from "@/lib/validation";
import { Eyebrow, Reveal, RevealText } from "./Reveal";
import { BRAND, CONTACT, HERO } from "./content";

type SubmitStatus = "idle" | "submitting" | "success" | "mailto" | "error";

export default function ContactFooter() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
    const [budget, setBudget] = useState(BUDGETS[1]);
    const [timeline, setTimeline] = useState(TIMELINES[1]);
    const [message, setMessage] = useState("");
    const [website, setWebsite] = useState(""); // honeypot
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<SubmitStatus>("idle");
    const [feedback, setFeedback] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const onPrefill = (e: Event) => {
            const detail = (e as CustomEvent<string>).detail;
            if (detail && PROJECT_TYPES.includes(detail)) {
                setProjectType(detail);
            }
        };
        window.addEventListener("prefill-project", onPrefill);
        return () => window.removeEventListener("prefill-project", onPrefill);
    }, []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch {
            window.location.href = `mailto:${CONTACT.email}`;
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFeedback("");

        const clientCheck = validateContactInquiry({
            name,
            email,
            projectType,
            budget,
            timeline,
            message,
            website,
        });

        if (!clientCheck.valid) {
            setFieldErrors(clientCheck.errors as Record<string, string>);
            setStatus("error");
            setFeedback("Please check the highlighted fields before sending.");
            return;
        }

        setFieldErrors({});
        setStatus("submitting");

        try {
            const recaptchaToken = (await executeRecaptcha("contact_inquiry")) ?? undefined;
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: clientCheck.data?.name,
                    email: clientCheck.data?.email,
                    projectType: clientCheck.data?.projectType,
                    budget: clientCheck.data?.budget,
                    timeline: clientCheck.data?.timeline,
                    message: clientCheck.data?.message,
                    website,
                    recaptchaToken,
                }),
            });

            const json = (await res.json()) as {
                ok?: boolean;
                delivered?: boolean;
                fallbackMailto?: string;
                message?: string;
                errors?: Record<string, string>;
            };

            if (!res.ok || !json.ok) {
                if (json.errors) setFieldErrors(json.errors);
                setStatus("error");
                setFeedback(json.message || "Could not submit your inquiry. Please try again.");
                return;
            }

            if (json.fallbackMailto && !json.delivered) {
                setStatus("mailto");
                setFeedback(json.message || "Opening your email app with your project brief.");
                window.location.href = json.fallbackMailto;
                return;
            }

            setStatus("success");
            setFeedback(json.message || "Thank you! Your inquiry has been received.");
            setName("");
            setEmail("");
            setMessage("");
        } catch {
            setStatus("error");
            setFeedback("Network error while sending. You can email me directly below.");
        }
    };

    return (
        <footer id="contact" data-scene="contact" data-merge-section="" className="contact">
            <div className="contact-grid">
                <div className="min-w-0">
                    <Eyebrow>{CONTACT.eyebrow}</Eyebrow>
                    <p className="availability-pill mt-4">
                        <span className="availability-dot" aria-hidden="true" />
                        {HERO.availability}
                    </p>
                    <RevealText as="h2" text={CONTACT.heading} className="h-contact mt-5" />
                    <Reveal as="p" y={16} duration={520} className="lead contact-body">
                        {CONTACT.body}
                    </Reveal>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a className="mail !mt-0" href={`mailto:${CONTACT.email}`}>
                            <span className="mail-t">{CONTACT.email}</span>
                            <span className="mail-arrow" aria-hidden="true">↗</span>
                        </a>
                        <button type="button" onClick={copyEmail} className="btn-ghost-vane text-xs uppercase tracking-[0.18em]">
                            {copied ? "Copied email" : "Copy email"}
                        </button>
                    </div>
                    <p className="label mt-6">{CONTACT.location}</p>
                </div>

                <form onSubmit={handleSubmit} className="inquiry-card" noValidate>
                    {/* Honeypot field for bot filtering */}
                    <div className="v-sr" aria-hidden="true">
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

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="inquiry-field">
                            <label htmlFor="inquiry-name" className="inquiry-label">
                                Your name *
                            </label>
                            <input
                                id="inquiry-name"
                                name="name"
                                type="text"
                                required
                                autoComplete="name"
                                placeholder="e.g. Sarah Ahmed"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                aria-invalid={Boolean(fieldErrors.name)}
                                className="inquiry-input"
                            />
                            {fieldErrors.name && <p className="inquiry-error">{fieldErrors.name}</p>}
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
                                autoComplete="email"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                aria-invalid={Boolean(fieldErrors.email)}
                                className="inquiry-input"
                            />
                            {fieldErrors.email && <p className="inquiry-error">{fieldErrors.email}</p>}
                        </div>
                    </div>

                    <fieldset className="mt-6">
                        <legend className="inquiry-label mb-3">What service do you need?</legend>
                        <div className="flex flex-wrap gap-2">
                            {PROJECT_TYPES.map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setProjectType(type)}
                                    data-selected={projectType === type ? "" : undefined}
                                    className="inquiry-chip"
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <fieldset>
                            <legend className="inquiry-label mb-3">Estimated budget</legend>
                            <div className="flex flex-wrap gap-2">
                                {BUDGETS.map((b) => (
                                    <button
                                        key={b}
                                        type="button"
                                        onClick={() => setBudget(b)}
                                        data-selected={budget === b ? "" : undefined}
                                        className="inquiry-chip"
                                    >
                                        {b}
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <fieldset>
                            <legend className="inquiry-label mb-3">Target timeline</legend>
                            <div className="flex flex-wrap gap-2">
                                {TIMELINES.map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setTimeline(t)}
                                        data-selected={timeline === t ? "" : undefined}
                                        className="inquiry-chip"
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                    </div>

                    <div className="inquiry-field mt-6">
                        <label htmlFor="inquiry-message" className="inquiry-label">
                            Project brief *
                        </label>
                        <textarea
                            id="inquiry-message"
                            name="message"
                            rows={4}
                            required
                            placeholder="Tell me about your business, goals, and any reference links..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            aria-invalid={Boolean(fieldErrors.message)}
                            className="inquiry-input inquiry-textarea"
                        />
                        {fieldErrors.message && <p className="inquiry-error">{fieldErrors.message}</p>}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <button type="submit" disabled={status === "submitting"} className="btn-accent">
                            {status === "submitting" ? "Sending brief..." : "Send project inquiry"}
                            <span aria-hidden="true">↗</span>
                        </button>
                        <span className="text-xs text-[#69656a]">Fixed quote · No obligation</span>
                    </div>

                    {feedback && (
                        <p
                            role="status"
                            aria-live="polite"
                            className={`mt-4 text-sm font-medium ${status === "error" ? "text-[#92140c]" : "text-[#1e1e24]"}`}
                        >
                            {feedback}
                        </p>
                    )}
                </form>
            </div>

            <div className="foot">
                <div className="foot-sig">
                    <p className="foot-name">{BRAND.full}</p>
                    <p className="label foot-tag">{CONTACT.tagline}</p>
                </div>
                <nav aria-label="Social" className="foot-social">
                    <ul>
                        {CONTACT.socials.map((s) => (
                            <li key={s.label}>
                                <a href={s.href} target="_blank" rel="noreferrer noopener">
                                    {s.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <p className="label foot-copy">© {new Date().getFullYear()} {BRAND.full}. All rights reserved.</p>
            </div>
        </footer>
    );
}
