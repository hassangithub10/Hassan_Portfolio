import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { DEFAULT_TITLE, SITE_URL } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const viewport: Viewport = {
    themeColor: "#08090a",
    colorScheme: "dark",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: DEFAULT_TITLE,
    authors: [{ name: SITE.name, url: SITE_URL }],
    creator: SITE.name,
    publisher: SITE.name,
    icons: {
        icon: [
            { url: "/logo.svg", type: "image/svg+xml" },
            { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
            { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

    return (
        <html lang="en">
            <head>
                <meta name="referrer" content="strict-origin-when-cross-origin" />
            </head>
            <body>
                {gaId && (
                    <>
                        <Script
                            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
                            strategy="afterInteractive"
                        />
                        <Script id="google-analytics" strategy="afterInteractive">
                            {`
                                window.dataLayer = window.dataLayer || [];
                                function gtag(){dataLayer.push(arguments);}
                                gtag('js', new Date());
                                gtag('config', '${gaId}');
                            `}
                        </Script>
                    </>
                )}

                {recaptchaSiteKey && (
                    <Script
                        src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`}
                        strategy="afterInteractive"
                    />
                )}

                {children}
            </body>
        </html>
    );
}
