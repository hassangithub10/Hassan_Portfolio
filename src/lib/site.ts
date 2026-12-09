/**
 * Single source of truth for all portfolio content, SEO metadata, and contact details.
 */
export const SITE = {
    name: "Hassan Sarfraz",
    role: "Next.js Developer & AI Enthusiast",
    headline: "NEXT.JS DEVELOPER & AI Enthusiast",
    url: "https://hassansarfraz.online",
    email: "digitalwork.990@gmail.com",
    /** International format, digits only (e.g. "923001234567"). Leave empty to hide the WhatsApp button. */
    whatsapp: "",
    location: "Lahore, Pakistan",
    github: "https://github.com/hassangithub10",
    linkedin: "https://linkedin.com/in/hassan-sarfraz-6047ba269",
    replyTime: "within one working day",
    availability: "Open to work · Accepting new client projects",
    copyrightYear: 2026,
    lastUpdated: "2026-12-09",
    /** Formspree-style endpoint. Set NEXT_PUBLIC_FORM_ENDPOINT to receive form enquiries directly. */
    formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
};

export const NAV = [
    { label: "Services", href: "#services" },
    { label: "Stack", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Experience", href: "#experience" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
];

export const PROJECT_TYPES = [
    "Business website",
    "Web app or portal",
    "POS system",
    "Substantial CMS",
    "SEO and analytics",
    "Not sure yet",
] as const;

export const BUDGETS = [
    "Under $500",
    "$500 to $1,500",
    "$1,500 to $5,000",
    "$5,000+",
    "Let's discuss",
] as const;

export const TIMELINES = [
    "ASAP (2–3 weeks)",
    "Within 1 month",
    "1–3 months",
    "Flexible",
] as const;

export const STATS = [
    { value: "4", suffix: "+", label: "Years building for the web" },
    { value: "25", suffix: "+", label: "Client projects delivered" },
    { value: "2", suffix: "", label: "Core markets: US & Pakistan" },
    { value: "100", suffix: "%", label: "Direct founder communication" },
] as const;

export const SERVICES = [
    {
        id: "website",
        title: "Business Websites & Substantial CMS",
        text: "Clear, fast websites and Substantial CMS platforms that give your team full editorial control over content, media, and landing pages. Built on Next.js, headless CMS, or WordPress.",
        deliverable: "2–4 weeks · Substantial CMS, mobile-first UI & lead capture",
        tags: ["Next.js", "Substantial CMS", "WordPress", "Elementor"],
        projectType: "Substantial CMS",
    },
    {
        id: "apps",
        title: "Web Apps, AI Workflows & POS Systems",
        text: "Custom Point of Sale (POS) platforms, AI-assisted workflows, booking tools, and operational dashboards with inventory sync, invoicing, role-based auth, and reliable databases.",
        deliverable: "4–8 weeks · POS terminal UI, AI tools, MySQL/PostgreSQL & admin",
        tags: ["Next.js", "POS Systems", "AI Integration", "TypeScript", "MySQL"],
        projectType: "POS system",
    },
    {
        id: "redesign",
        title: "Redesign, 3D UI & Speed Optimization",
        text: "Rebuilding slow or dated sites mobile-first with interactive 3D motion and Core Web Vitals tuning while preserving URL equity, redirects, and existing search rankings.",
        deliverable: "2–3 weeks · Core Web Vitals, 301 redirects & UI overhaul",
        tags: ["Figma", "Next.js", "GSAP / Three.js", "Core Web Vitals"],
        projectType: "Business website",
    },
    {
        id: "seo",
        title: "Technical SEO, AEO & GEO",
        text: "Clean semantic HTML, JSON-LD structured data, Search Console, GA4, and AI-readable architecture so both Google and generative search understand your business.",
        deliverable: "1–2 weeks · JSON-LD Schema, GA4, GSC & llms.txt",
        tags: ["Technical SEO", "AEO", "JSON-LD", "GA4"],
        projectType: "SEO and analytics",
    },
] as const;

export interface SkillItem {
    name: string;
    level: number;
    icon: string;
    alt: string;
}

export const SKILLS: SkillItem[] = [
    { name: "Next.js", level: 95, icon: "/uploads/2026/02/nextjs.webp", alt: "Next.js framework icon" },
    { name: "React", level: 92, icon: "/uploads/2026/02/reactjs.webp", alt: "React library icon" },
    { name: "TypeScript", level: 92, icon: "/uploads/2026/02/typescript.webp", alt: "TypeScript language icon" },
    { name: "Tailwind CSS", level: 96, icon: "/uploads/2026/02/tailwind_css.webp", alt: "Tailwind CSS icon" },
    { name: "WordPress", level: 94, icon: "/uploads/2026/02/wordpress.webp", alt: "WordPress CMS icon" },
    { name: "Node.js", level: 85, icon: "/uploads/2026/02/nodejs.webp", alt: "Node.js runtime icon" },
    { name: "MySQL", level: 82, icon: "/uploads/2026/02/mysql.webp", alt: "MySQL database icon" },
    { name: "Figma", level: 88, icon: "/uploads/2026/02/figma.webp", alt: "Figma UI design tool icon" },
    { name: "Technical SEO", level: 94, icon: "/uploads/2026/02/seo.webp", alt: "Technical SEO optimization icon" },
    { name: "AEO & GEO", level: 90, icon: "/uploads/2026/02/aeo.webp", alt: "Answer Engine and Generative Engine Optimization icon" },
    { name: "Google Analytics", level: 90, icon: "/uploads/2026/02/google_analytics.webp", alt: "Google Analytics 4 icon" },
    { name: "Search Console", level: 92, icon: "/uploads/2026/02/google_search_console.webp", alt: "Google Search Console icon" },
];

export const PROCESS = [
    {
        title: "Intro call",
        text: "We discuss your business goals, target customers, and what measurable success looks like.",
    },
    {
        title: "Plan & Figma design",
        text: "You review and approve the sitemap, page hierarchy, and Figma design before development begins.",
    },
    {
        title: "Build & review",
        text: "I develop the site with semantic markup, speed optimization, and share a live preview link for feedback.",
    },
    {
        title: "Launch & grow",
        text: "I configure domain, SSL, Search Console, and GA4 analytics, then stay available for ongoing updates.",
    },
] as const;

export const EXPERIENCE = [
    {
        id: "dks",
        company: "Digital Konnecter Systems (DKS)",
        position: "Full-Stack Developer",
        location: "Lahore, PK",
        period: "Nov 2023 — Present",
        highlights: [
            "Leading frontend architecture and production Next.js builds for business clients.",
            "Implementing responsive, WCAG-compliant interfaces with measurable Core Web Vitals gains.",
            "Integrating structured data, analytics tracking, and conversion-focused lead flows.",
        ],
    },
    {
        id: "freelance",
        company: "Independent Freelance Practice",
        position: "Web Designer, Developer & SEO Consultant",
        location: "Remote · US & Pakistan",
        period: "2022 — Present",
        highlights: [
            "Delivered 25+ websites across healthcare, automotive, non-profit, and SaaS sectors.",
            "Built custom WordPress + Elementor and Next.js sites tailored for local and international SEO.",
            "Provided direct fixed-quote delivery from Figma wireframes through post-launch support.",
        ],
    },
    {
        id: "pseudosquare",
        company: "Pseudosquare",
        position: "Frontend Development Intern",
        location: "Lahore, PK",
        period: "Jan 2023 — Apr 2023",
        highlights: [
            "Built responsive UI components using React, HTML5, and modern CSS.",
            "Assisted with cross-browser QA testing and frontend performance cleanup.",
        ],
    },
] as const;

export const EDUCATION = [
    {
        id: "gcuf",
        institution: "Government College University Faisalabad",
        degree: "BS (Hons) Computer Science",
        period: "2018 — 2022",
        detail: "Focused on Software Engineering, Web Technologies, Databases, and Human-Computer Interaction.",
    },
] as const;

export interface WorkItem {
    name: string;
    industry: string;
    summary: string;
    image: string;
    alt: string;
    url: string;
    stack: string[];
}

export const WORK: WorkItem[] = [
    {
        name: "Digital Konnecter Systems",
        industry: "IT & Software Integration",
        summary: "Corporate Next.js website for a Pakistani IT integrator built to establish enterprise credibility and generate service enquiries.",
        image: "/uploads/2026/03/dks.webp",
        alt: "Digital Konnecter Systems corporate IT website built with Next.js by Hassan Sarfraz",
        url: "https://www.dks.com.pk",
        stack: ["Next.js", "TypeScript", "Framer Motion"],
    },
    {
        name: "Oris Dental",
        industry: "Cosmetic Dentistry",
        summary: "Conversion-focused WordPress website for a cosmetic dental clinic designed to turn local searches into consultation bookings.",
        image: "/uploads/2026/03/oriscare.webp",
        alt: "Oris Dental cosmetic dentistry website designed in WordPress and Elementor by Hassan Sarfraz",
        url: "https://www.oriscare.com",
        stack: ["WordPress", "Elementor", "WP Forms"],
    },
    {
        name: "Khudii Welfare",
        industry: "Non-Profit & Digital Welfare",
        summary: "Community welfare platform connecting donors, volunteers, and healthcare/education initiatives across Pakistan.",
        image: "/uploads/2026/03/khudii.webp",
        alt: "Khudii Welfare non-profit donor and volunteer web platform built in React and Tailwind CSS",
        url: "https://www.khudii.com",
        stack: ["React", "Tailwind CSS", "Framer Motion"],
    },
    {
        name: "Cheo's Auto Service",
        industry: "Auto Repair · Arizona, US",
        summary: "Mobile-first local business website for an Arizona family auto repair shop with services and calls one tap away.",
        image: "/uploads/2026/03/cheosautosservice.webp",
        alt: "Cheo's Auto Service automotive repair website in Apache Junction Arizona built by Hassan Sarfraz",
        url: "https://www.cheosautoservice.com",
        stack: ["WordPress", "Elementor", "Local SEO"],
    },
    {
        name: "Mindzbay",
        industry: "AI Communication Platform",
        summary: "B2B product marketing website presenting an AI-driven call center and omni-channel communication suite.",
        image: "/uploads/2026/03/mindzbay.webp",
        alt: "Mindzbay AI communication and call center platform website built with WordPress",
        url: "https://www.mindzbay.com",
        stack: ["WordPress", "Elementor", "WP Forms"],
    },
    {
        name: "Al Makki Al Madni Dialysis Center",
        industry: "Healthcare Charity",
        summary: "Patient and donor information portal for a non-profit dialysis center serving chronic kidney disease patients.",
        image: "/uploads/2026/03/mmdc.webp",
        alt: "Al Makki Al Madni Dialysis Center healthcare charity website designed by Hassan Sarfraz",
        url: "https://www.mmdcpak.com",
        stack: ["WordPress", "Elementor", "UI/UX"],
    },
    {
        name: "D&D Autoworks",
        industry: "Auto Repair · Minneapolis, US",
        summary: "Trust-focused website for a family-owned Minneapolis auto repair shop serving drivers since 1997.",
        image: "/uploads/2026/03/dnd.webp",
        alt: "D&D Autoworks Minneapolis auto repair business website built by Hassan Sarfraz",
        url: "https://www.danddautoworks.com",
        stack: ["WordPress", "Elementor", "Local SEO"],
    },
    {
        name: "Engr. Ali Zaman",
        industry: "Executive Personal Brand",
        summary: "Next.js portfolio positioning a strategic planning and supply chain specialist for senior leadership roles.",
        image: "/uploads/2026/03/alizaman.webp",
        alt: "Engr. Ali Zaman supply chain executive portfolio built with Next.js and Tailwind CSS",
        url: "https://www.alizaman.site",
        stack: ["Next.js", "Tailwind CSS", "Technical SEO"],
    },
];

export const FAQS = [
    {
        q: "How much does a business website cost?",
        a: "Pricing depends on page count, custom functionality, and content scope. After a short intro call, I provide a clear fixed-price quote before any work begins.",
    },
    {
        q: "How long does it take to design and launch a website?",
        a: "A typical business website takes two to four weeks from kickoff to launch. Custom web apps or portals take four to eight weeks with an agreed milestone schedule.",
    },
    {
        q: "Can I manage content with a Substantial CMS after launch?",
        a: "Yes. I build Substantial CMS setups—whether headless CMS for Next.js or custom WordPress architectures—with intuitive visual editors, structured content models, and a post-launch walkthrough.",
    },
    {
        q: "Do you build custom POS (Point of Sale) and inventory systems?",
        a: "Yes. I build browser-based POS terminal interfaces, inventory and billing dashboards, and storefront-to-POS integrations using Next.js, TypeScript, Node.js, and MySQL.",
    },
    {
        q: "Will my website be set up for Google and AI search?",
        a: "Yes. Every build includes semantic HTML headings, clean metadata, JSON-LD structured data, fast Core Web Vitals, Search Console, and Google Analytics 4 setup.",
    },
    {
        q: "Do you work with clients outside Pakistan?",
        a: "Yes. I work directly with businesses in the United States, UK, UAE, and Pakistan over email, chat, and scheduled calls across time zones.",
    },
    {
        q: "What happens after the website goes live?",
        a: "I remain available for ongoing maintenance, speed tuning, and new landing pages—you message me directly rather than waiting in a support queue.",
    },
] as const;

export const CONTACT = {
    eyebrow: "Hire Me / Request a Quote",
    heading: "Start Your Website or Web App Project",
    body: `Share your project scope, budget range, and timeline. I review every inquiry personally and reply ${SITE.replyTime} with honest guidance and a fixed quote.`,
    email: SITE.email,
    location: `${SITE.location} · Serving clients worldwide`,
    tagline: "Next.js Development, AI Workflows, POS Systems & Substantial CMS.",
    socials: [
        { label: "GitHub", href: SITE.github },
        { label: "LinkedIn", href: SITE.linkedin },
        ...(SITE.whatsapp ? [{ label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}` }] : []),
    ],
};
