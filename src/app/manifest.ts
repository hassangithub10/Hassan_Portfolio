import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Hassan Sarfraz — Web Designer & Next.js Developer",
        short_name: "Hassan Sarfraz",
        description:
            "Fast, search-ready WordPress and Next.js websites, web apps, and technical SEO built to bring in customers.",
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
