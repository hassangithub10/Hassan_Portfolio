import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Hassan Sarfraz - Web Designer & Developer",
        short_name: "Hassan Sarfraz",
        description: "Fast, good-looking business websites that bring in customers.",
        start_url: "/",
        display: "standalone",
        background_color: "#fff8f0",
        theme_color: "#92140c",

        icons: [
            {
                src: "/logo.svg",
                sizes: "any",
                type: "image/svg+xml",
            },
        ],
    };
}
