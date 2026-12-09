import type { Metadata } from "next";
import { SITE } from "./site";

export const SITE_URL = SITE.url;
export const SITE_NAME = `${SITE.name} — Web Design & Development`;
export const DEFAULT_TITLE =
    "Hassan Sarfraz | Freelance Web Designer & Next.js Developer for Businesses";
export const DEFAULT_DESCRIPTION =
    "Open for freelance projects. I design and build fast, search-ready WordPress and Next.js websites, custom web apps, and technical SEO that turn visitors into paying customers.";
export const OG_IMAGE = `${SITE_URL}/og.png`;
export const DEFAULT_KEYWORDS = [
    "freelance web designer",
    "freelance Next.js developer",
    "hire web developer Pakistan",
    "business website design services",
    "WordPress developer for hire",
    "website redesign agency",
    "technical SEO consultant",
    "AEO and GEO optimization",
    "Hassan Sarfraz",
];

export function getDynamicSEO(
    route: string = "/",
    fallbackTitle: string = DEFAULT_TITLE,
    fallbackDesc: string = DEFAULT_DESCRIPTION,
    dynamicData?: {
        title?: string | null;
        description?: string | null;
        keywords?: string | null;
        image?: string | null;
        url?: string | null;
    }
): Metadata {
    const canonicalPath = dynamicData?.url ?? route;
    const canonicalUrl = canonicalPath === "/" ? SITE_URL : `${SITE_URL}${canonicalPath}`;
    const title = dynamicData?.title || fallbackTitle;
    const description = dynamicData?.description || fallbackDesc;
    const ogImage = dynamicData?.image || OG_IMAGE;

    const keywords = dynamicData?.keywords
        ? dynamicData.keywords.split(",").map((k) => k.trim())
        : DEFAULT_KEYWORDS;

    return {
        metadataBase: new URL(SITE_URL),
        title,
        description,
        keywords,
        authors: [{ name: SITE.name, url: SITE_URL }],
        creator: SITE.name,
        publisher: SITE.name,
        alternates: {
            canonical: canonicalUrl,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            siteName: SITE_NAME,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: "Hassan Sarfraz — Freelance Web Designer & Next.js Developer",
                },
            ],
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [ogImage],
        },
    };
}
