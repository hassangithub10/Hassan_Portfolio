import VaneApp from "@/components/vane/VaneApp";
import StructuredData from "@/components/seo/StructuredData";
import { getDynamicSEO } from "@/lib/seo";
import { FAQS, SERVICES, SITE } from "@/lib/site";
import type { Metadata } from "next";
import type { Graph } from "schema-dts";

export function generateMetadata(): Metadata {
    return getDynamicSEO("/");
}

export default function Home() {
    const jsonLd: Graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": `${SITE.url}/#website`,
                url: SITE.url,
                name: "Hassan Sarfraz — Freelance Web Designer & Developer",
                description: "Freelance web design, Next.js and WordPress development, and technical SEO services for growing businesses.",
                inLanguage: "en-US",
            },
            {
                "@type": "Person",
                "@id": `${SITE.url}/#person`,
                name: SITE.name,
                url: SITE.url,
                jobTitle: "Freelance Web Designer & Full-Stack Developer",
                email: `mailto:${SITE.email}`,
                address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
                sameAs: [SITE.github, SITE.linkedin],
                knowsAbout: ["Web design", "Web development", "Next.js", "React", "TypeScript", "WordPress", "Technical SEO", "Website performance"],
                alumniOf: { "@type": "CollegeOrUniversity", name: "Government College University Faisalabad" },
            },
            {
                "@type": "ProfessionalService",
                "@id": `${SITE.url}/#service`,
                name: "Hassan Sarfraz Web Design & Development",
                url: SITE.url,
                image: `${SITE.url}/og.png`,
                email: SITE.email,
                priceRange: "$$",
                founder: { "@id": `${SITE.url}/#person` },
                address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
                areaServed: ["US", "GB", "AE", "PK", "Worldwide"],
                contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "sales",
                    email: SITE.email,
                    availableLanguage: ["English", "Urdu"],
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Freelance Web Design & Development Services",
                    itemListElement: SERVICES.map((s) => ({
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: s.title,
                            description: s.text,
                            provider: { "@id": `${SITE.url}/#person` },
                        },
                    })),
                },
            },
            {
                "@type": "FAQPage",
                "@id": `${SITE.url}/#faq`,
                mainEntity: FAQS.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${SITE.url}/#breadcrumb`,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: SITE.url,
                    },
                ],
            },
        ],
    };

    return (
        <>
            <StructuredData data={jsonLd as unknown as Record<string, unknown>} />
            <VaneApp />
        </>
    );
}
