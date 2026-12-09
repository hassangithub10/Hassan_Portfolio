"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    };

    return (
        <button type="button" onClick={handleCopy} className="tp-button" aria-live="polite">
            {copied ? "EMAIL COPIED" : "COPY EMAIL"}
        </button>
    );
}
