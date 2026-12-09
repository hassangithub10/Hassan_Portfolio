import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Hassan Sarfraz — Next.js Developer & AI Enthusiast",
        short_name: "Hassan Sarfraz",
        description:
            "Next.js web apps, AI workflows, custom POS systems, Substantial CMS platforms, and technical SEO.",
        start_url: "/",
        display: "standalone",
        background_color: "#08090a",
        theme_color: "#ff4f24",
        icons: [
            {
                src: "/logo.svg",
                sizes: "any",
                type: "image/svg+xml",
            },
            {
                src: "/icon-192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
