// Google reCAPTCHA v3 client helper (static-compatible)

export const RECAPTCHA_SITE_KEY =
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

declare global {
    interface Window {
        grecaptcha?: {
            ready: (callback: () => void) => void;
            execute: (siteKey: string, options: { action: string }) => Promise<string>;
        };
    }
}

/**
 * Execute Google reCAPTCHA v3 verification for a given user action on the client.
 * Returns the reCAPTCHA token if available.
 */
export async function executeRecaptcha(action: string): Promise<string | null> {
    if (typeof window === "undefined") return null;

    try {
        if (!RECAPTCHA_SITE_KEY) {
            return null;
        }

        if (window.grecaptcha) {
            return new Promise((resolve) => {
                window.grecaptcha?.ready(async () => {
                    try {
                        const token = await window.grecaptcha?.execute(RECAPTCHA_SITE_KEY, {
                            action,
                        });
                        resolve(token || null);
                    } catch (err) {
                        console.warn("[reCAPTCHA v3] Execution warning:", err);
                        resolve(null);
                    }
                });
            });
        }
    } catch {
        return null;
    }

    return null;
}
