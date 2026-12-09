import type { Metadata } from "next";
import type { Graph } from "schema-dts";
import StructuredData from "@/components/seo/StructuredData";
import TerminalPortfolio from "@/components/terminal/TerminalPortfolio";
import { getDynamicSEO } from "@/lib/seo";
import { EDUCATION, FAQS, SERVICES, SITE, WORK } from "@/lib/site";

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
                name: "Hassan Sarfraz — Next.js Developer & AI Enthusiast",
                description:
                    "Next.js web apps, AI workflows, custom POS systems, Substantial CMS platforms, and technical SEO services for growing businesses.",
                inLanguage: "en-US",
                publisher: { "@id": `${SITE.url}/#person` },
            },
            {
                "@type": "ProfilePage",
                "@id": `${SITE.url}/#webpage`,
                url: SITE.url,
                name: "Hassan Sarfraz | Next.js Developer & AI Enthusiast",
                isPartOf: { "@id": `${SITE.url}/#website` },
                mainEntity: { "@id": `${SITE.url}/#person` },
                dateModified: SITE.lastUpdated,
                inLanguage: "en-US",
            },
            {
                "@type": "Person",
                "@id": `${SITE.url}/#person`,
                name: SITE.name,
                url: SITE.url,
                image: `${SITE.url}/portrait/hero.webp`,
                jobTitle: SITE.role,
                email: `mailto:${SITE.email}`,
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Lahore",
                    addressCountry: "PK",
                },
                sameAs: [SITE.github, SITE.linkedin],
                knowsLanguage: ["English", "Urdu"],
                knowsAbout: [
                    "Next.js",
                    "AI workflows",
                    "POS systems",
                    "Substantial CMS",
                    "Full-stack web development",
                    "React",
                    "TypeScript",
                    "WordPress",
                    "Technical SEO",
                    "Answer Engine Optimization (AEO)",
                    "Generative Engine Optimization (GEO)",
                    "Core Web Vitals",
                ],
                alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: EDUCATION[0].institution,
                },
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
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Lahore",
                    addressCountry: "PK",
                },
                areaServed: [
                    { "@type": "Country", name: "United States" },
                    { "@type": "Country", name: "United Kingdom" },
                    { "@type": "Country", name: "United Arab Emirates" },
                    { "@type": "Country", name: "Pakistan" },
                ],
                contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "sales",
                    email: SITE.email,
                    availableLanguage: ["English", "Urdu"],
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Freelance Web Design, Development & SEO Services",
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
                "@type": "ItemList",
                "@id": `${SITE.url}/#portfolio`,
                name: "Selected Web Design & Development Client Projects",
                numberOfItems: WORK.length,
                itemListElement: WORK.map((project, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    item: {
                        "@type": "CreativeWork",
                        name: project.name,
                        description: project.summary,
                        url: project.url,
                        image: `${SITE.url}${project.image}`,
                        creator: { "@id": `${SITE.url}/#person` },
                        keywords: project.stack.join(", "),
                    },
                })),
            },
            {
                "@type": "FAQPage",
                "@id": `${SITE.url}/#faq`,
                mainEntity: FAQS.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: faq.a,
                    },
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
            <TerminalPortfolio />
        </>
    );
}
