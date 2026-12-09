/**
 * Copy for the Service Provider experience. Business data (projects, services, stats, FAQs, contact)
 * is read from @/lib/site so there is a single source of truth.
 */
import { FAQS, OUTCOMES, PROCESS, SERVICES, SITE, STATS, WORK } from "@/lib/site";

export const BRAND = {
    first: "Hassan",
    last: "Sarfraz",
    full: SITE.name,
    monogram: "HS",
    portrait: "/portrait/hero.webp",
};

export const NAV_LINKS = [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
];

export const HERO = {
    availability: "Open to work · Accepting new client projects",
    roles: ["Web Design", "Next.js & WordPress", "Technical SEO", "Conversion Focus"],
    h1Text: `${SITE.name} — Freelance Web Designer & Next.js Developer for Business Websites`,
    description:
        "Available for freelance & contract work. I design and build fast, search-ready websites and web apps that turn visitors into paying enquiries.",
    primaryCta: "Start a project",
    secondaryCta: "View services",
    cue: "Scroll to explore",
};

export const MARQUEE_WORDS = [
    "Open for Projects",
    "Fixed-Quote Builds",
    "Next.js & WordPress",
    "Technical SEO & GEO",
    "Convert Visitors",
];

export const STORY = {
    eyebrow: "Why Hire Me",
    heading: "Websites built to bring in customers.",
    body: "I'm a freelance web designer and full-stack developer based in Lahore, working with businesses in the US, UK, UAE, and Pakistan. Instead of bloated templates or agency overhead, you work directly with the person designing, coding, and optimizing your site for speed, search, and enquiries.",
    principles: [
        ...OUTCOMES,
        {
            title: "Direct freelance partnership",
            text: "Clear fixed quotes, weekly live previews, and direct post-launch support — you message me, never a ticket queue.",
        },
    ],
};

export const WORK_SECTION = {
    eyebrow: "Selected Client Work",
    heading: "Sites that bring in customers.",
    items: WORK.slice(0, 6),
};

export const IMPACT = {
    eyebrow: "Proven Track Record",
    heading: "Four years, measured.",
    stats: STATS.map((s) => ({ value: `${s.value}${s.suffix}`, label: s.label })),
};

/** Image shown beside each service (existing project screenshots). */
const SERVICE_IMAGES: Record<string, string> = {
    website: "/uploads/2026/03/oriscare.webp",
    apps: "/uploads/2026/03/khudii.webp",
    redesign: "/uploads/2026/03/dks.webp",
    seo: "/uploads/2026/03/mindzbay.webp",
};

const SERVICE_DELIVERABLES: Record<string, string> = {
    website: "2–4 weeks · Mobile-first UI, CMS & contact forms",
    apps: "4–8 weeks · Auth, database, APIs & admin dashboard",
    redesign: "2–3 weeks · Core Web Vitals, 301 redirects & fresh UI",
    seo: "1–2 weeks · Schema JSON-LD, GA4, Search Console & llms.txt",
};

export const SERVICES_SECTION = {
    eyebrow: "Services & Deliverables",
    heading: "How I can help your business.",
    items: SERVICES.map((s) => ({
        id: s.id,
        title: s.title,
        text: s.text,
        tags: s.tags,
        projectType: s.projectType,
        deliverable: SERVICE_DELIVERABLES[s.id] ?? "Fixed-quote scope",
        image: SERVICE_IMAGES[s.id] ?? "/uploads/2026/03/dks.webp",
    })),
};

export const PROCESS_SECTION = {
    eyebrow: "How We Work Together",
    heading: "From intro call to launch.",
    steps: PROCESS,
};

export const FAQ_SECTION = {
    eyebrow: "Common Questions",
    heading: "Clear answers before we start.",
    items: FAQS,
};

export const CONTACT = {
    eyebrow: "Hire Me / Get a Quote",
    heading: "Have a project in mind? Let's build it.",
    body: `Tell me what you're building and your rough timeline. I review every brief personally and reply ${SITE.replyTime} with honest advice and a fixed quote.`,
    email: SITE.email,
    location: `${SITE.location} · Serving clients worldwide`,
    tagline: "Freelance Web Design, Development & SEO.",
    socials: [
        { label: "GitHub", href: SITE.github },
        { label: "LinkedIn", href: SITE.linkedin },
        ...(SITE.whatsapp ? [{ label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}` }] : []),
    ],
};
