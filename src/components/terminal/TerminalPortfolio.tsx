import Image from "next/image";
import {
    CONTACT,
    EDUCATION,
    EXPERIENCE,
    FAQS,
    NAV,
    PROCESS,
    SERVICES,
    SITE,
    SKILLS,
    STATS,
    WORK,
} from "@/lib/site";
import CopyEmailButton from "./CopyEmailButton";
import FuturisticEffects from "./FuturisticEffects";
import InquiryForm from "./InquiryForm";

function SectionLabel({ number, tag }: { number: string; tag: string }) {
    return (
        <div className="tp-label-row fx-parallax-wrap" aria-hidden="true">
            <p className="tp-label">
                <span>{"//"}</span> SECTION_{number} <em>:: {tag}</em>
            </p>
            <b className="fx-parallax-layer" data-depth="72">
                {number}
            </b>
        </div>
    );
}

function Tag({ children }: { children: string }) {
    return <span className="tp-tag">{children}</span>;
}

export default function TerminalPortfolio() {
    return (
        <div className="terminal-root">
            <FuturisticEffects />

            {/* Ambient parallax backdrop layers */}
            <div className="tp-atmo" aria-hidden="true">
                <div className="tp-atmo-orb tp-atmo-orb--ember" />
                <div className="tp-atmo-orb tp-atmo-orb--cyan" />
                <div className="tp-atmo-scanline" />
            </div>

            <a className="tp-skip-link" href="#main-content">
                Skip to main content
            </a>

            <header className="tp-header">
                <nav className="tp-nav" aria-label="Main navigation">
                    <a className="tp-brand" href="#top">
                        <span className="tp-brand-pulse" aria-hidden="true" />
                        <span aria-hidden="true">&gt;</span> HASSAN_SARFRAZ
                    </a>

                    <ul className="tp-nav-links">
                        {NAV.filter((item) => item.href !== "#contact").map((item) => (
                            <li key={item.href}>
                                <a className="tp-nav-link" href={item.href}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="tp-nav-right">
                        <a
                            className="tp-icon-link"
                            href={SITE.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Hassan Sarfraz on GitHub"
                        >
                            GH
                        </a>
                        <a
                            className="tp-icon-link"
                            href={SITE.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Hassan Sarfraz on LinkedIn"
                        >
                            in
                        </a>
                        <a className="tp-nav-contact" href="#contact">
                            [ CONTACT ]
                        </a>
                    </div>
                </nav>
            </header>

            <main id="main-content" className="tp-main">
                <section id="top" data-scene="top" className="tp-hero" aria-labelledby="hero-heading">
                    <SectionLabel number="01" tag="CORE_INTERFACE" />

                    <div className="tp-hero-grid">
                        <div className="tp-hero-copy">
                            <p className="tp-availability tp-hero-stagger">
                                <span className="tp-availability-dot" aria-hidden="true" />
                                {SITE.availability}
                            </p>

                            <h1 id="hero-heading" className="tp-hero-stagger">
                                <span className="tp-hero-name">HASSAN SARFRAZ</span>
                                <span className="tp-h1-sub">
                                    NEXT.JS DEVELOPER &amp; AI Enthusiast
                                </span>
                            </h1>

                            <p className="tp-intro tp-hero-stagger">
                                I design and build high-performance Next.js web apps, AI-augmented interfaces, custom
                                POS (Point of Sale) systems, Substantial CMS platforms, and technical SEO architectures
                                that turn visitors into paying enquiries.
                            </p>

                            <div className="tp-actions tp-hero-stagger">
                                <a className="tp-button tp-button--primary" href="#work">
                                    [ EXPLORE CLIENT WORK ]
                                </a>
                                <a className="tp-button" href="#contact">
                                    [ REQUEST A QUOTE ]
                                </a>
                            </div>
                        </div>

                        <aside className="tp-hero-visor tp-hud-card" data-tilt-3d="8" aria-label="Developer profile telemetry">
                            <div className="tp-visor-bar">
                                <span className="tp-visor-code">ID // H_SARFRAZ.NODE</span>
                                <span className="tp-visor-live">
                                    <i aria-hidden="true" /> LIVE
                                </span>
                            </div>

                            <div className="tp-visor-frame">
                                <Image
                                    src="/portrait/hero.webp"
                                    alt="Hassan Sarfraz — Freelance Web Designer and Next.js Developer"
                                    width={640}
                                    height={640}
                                    priority
                                    className="tp-visor-img"
                                />
                                <div className="tp-visor-hud-grid" aria-hidden="true" />
                                <div className="tp-visor-overlay">
                                    <span>LOC // LAHORE_PK</span>
                                    <span>STACK // NEXT.JS · AI · POS · CMS</span>
                                </div>
                            </div>

                            <div className="tp-visor-metrics">
                                <div>
                                    <small>ARCHITECTURE</small>
                                    <strong>NEXT.JS / POS / CMS</strong>
                                </div>
                                <div>
                                    <small>RESPONSE</small>
                                    <strong>&lt; 24H QUOTE</strong>
                                </div>
                            </div>
                        </aside>
                    </div>

                    <dl className="tp-stats" aria-label="Key delivery metrics">
                        {STATS.map((stat) => (
                            <div className="tp-stat tp-hud-card" key={stat.label}>
                                <dt>{stat.label}</dt>
                                <dd>
                                    <span className="tp-stat-val" data-target={stat.value}>
                                        {stat.value}
                                    </span>
                                    {stat.suffix ? <span className="tp-stat-suffix">{stat.suffix}</span> : null}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section id="services" data-scene="services" className="tp-section" aria-labelledby="services-heading">
                    <SectionLabel number="02" tag="CAPABILITIES" />
                    <h2 id="services-heading">
                        WEB DESIGN, DEVELOPMENT &amp; TECHNICAL SEO SERVICES<span>.</span>
                    </h2>
                    <p className="tp-section-lead">
                        Fixed-quote digital products engineered for mobile speed, clean semantic code, and client
                        conversions.
                    </p>

                    <div className="tp-service-list">
                        {SERVICES.map((service, index) => (
                            <article className="tp-service tp-hud-card" data-tilt-3d="4" key={service.id}>
                                <div className="tp-service-copy">
                                    <h3>
                                        <span aria-hidden="true">&gt;</span> {service.title}
                                    </h3>
                                    <p>{service.text}</p>
                                    <p className="tp-deliverable">{service.deliverable}</p>
                                </div>
                                <div className="tp-tags">
                                    {service.tags.map((tag) => (
                                        <Tag key={tag}>{tag}</Tag>
                                    ))}
                                </div>
                                <span className="tp-row-index" aria-hidden="true">
                                    0{index + 1}
                                </span>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="skills" data-scene="skills" className="tp-section" aria-labelledby="skills-heading">
                    <SectionLabel number="03" tag="TECH_MATRIX" />
                    <h2 id="skills-heading">
                        CORE STACK &amp; TECHNICAL PROFICIENCY<span>.</span>
                    </h2>
                    <p className="tp-section-lead">
                        Production experience across modern frontend frameworks, WordPress, databases, and search
                        analytics.
                    </p>

                    <div className="tp-skills">
                        {SKILLS.map((skill) => (
                            <div className="tp-skill tp-hud-card" key={skill.name}>
                                <div className="tp-skill-heading">
                                    <span className="tp-skill-name">
                                        <Image
                                            src={skill.icon}
                                            alt={skill.alt}
                                            width={20}
                                            height={20}
                                            loading="lazy"
                                        />
                                        {skill.name.toUpperCase()}
                                    </span>
                                    <b>{skill.level}%</b>
                                </div>
                                <div
                                    className="tp-meter"
                                    role="progressbar"
                                    aria-label={`${skill.name} proficiency`}
                                    aria-valuenow={skill.level}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                >
                                    <span
                                        className="tp-meter-fill"
                                        style={{ transform: `scaleX(${skill.level / 100})` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="work" data-scene="work" className="tp-section" aria-labelledby="work-heading">
                    <SectionLabel number="04" tag="DEPLOYED_SYSTEMS" />
                    <h2 id="work-heading">
                        CLIENT WEBSITES &amp; WEB APP CASE STUDIES<span>.</span>
                    </h2>
                    <p className="tp-section-lead">
                        Selected production websites built for businesses and non-profits across the US and Pakistan.
                    </p>

                    <div className="tp-project-grid">
                        {WORK.map((project, index) => {
                            const host = project.url.replace(/^https?:\/\/(www\.)?/, "");
                            return (
                                <article
                                    className="tp-card tp-project tp-hud-card"
                                    data-tilt-3d="6"
                                    key={project.name}
                                >
                                    <div className="tp-project-chrome">
                                        <span className="tp-chrome-dots" aria-hidden="true">
                                            <i />
                                            <i />
                                            <i />
                                        </span>
                                        <span className="tp-chrome-host">{host}</span>
                                        <span className="tp-chrome-id">
                                            PROJ_{String(index + 1).padStart(3, "0")}
                                        </span>
                                    </div>

                                    <div className="tp-project-media">
                                        <Image
                                            src={project.image}
                                            alt={project.alt}
                                            width={1280}
                                            height={720}
                                            loading="lazy"
                                        />
                                        <div className="tp-project-sheen" aria-hidden="true" />
                                    </div>

                                    <p className="tp-prompt">
                                        [ {project.industry.toUpperCase()} ]
                                    </p>
                                    <h3>{project.name}</h3>
                                    <p>{project.summary}</p>
                                    <div className="tp-tags">
                                        {project.stack.map((tag) => (
                                            <Tag key={tag}>{tag}</Tag>
                                        ))}
                                    </div>
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${project.name} website (opens in a new tab)`}
                                    >
                                        ↗ VISIT LIVE SITE
                                    </a>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section id="process" data-scene="process" className="tp-section" aria-labelledby="process-heading">
                    <SectionLabel number="05" tag="EXECUTION_PIPELINE" />
                    <h2 id="process-heading">
                        HOW WE WORK FROM INTRO CALL TO LAUNCH<span>.</span>
                    </h2>
                    <p className="tp-section-lead">
                        A clear four-step workflow with fixed pricing and direct weekly previews.
                    </p>

                    <div className="tp-process-wrap">
                        <div className="tp-process-rail" aria-hidden="true">
                            <div className="tp-process-rail-fill" />
                        </div>

                        <ol className="tp-process-grid">
                            {PROCESS.map((step, index) => (
                                <li
                                    className="tp-card tp-process-card tp-hud-card"
                                    data-tilt-3d="6"
                                    key={step.title}
                                >
                                    <p className="tp-prompt">[ STEP_0{index + 1} ]</p>
                                    <h3>{step.title}</h3>
                                    <p>{step.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section
                    id="experience"
                    data-scene="experience"
                    className="tp-section"
                    aria-labelledby="experience-heading"
                >
                    <SectionLabel number="06" tag="TRACK_RECORD" />
                    <h2 id="experience-heading">
                        EXPERIENCE &amp; COMPUTER SCIENCE EDUCATION<span>.</span>
                    </h2>

                    <div className="tp-experience-grid">
                        {EXPERIENCE.map((item) => (
                            <article
                                className="tp-card tp-experience tp-hud-card"
                                data-tilt-3d="5"
                                key={item.id}
                            >
                                <p className="tp-prompt">{item.period}</p>
                                <h3>{item.company}</h3>
                                <p className="tp-role">
                                    {item.position} <span>· {item.location}</span>
                                </p>
                                <ul>
                                    {item.highlights.map((line) => (
                                        <li key={line}>{line}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>

                    {EDUCATION.map((edu) => (
                        <article className="tp-education tp-hud-card" data-tilt-3d="3" key={edu.id}>
                            <p className="tp-prompt">[ EDUCATION · {edu.period} ]</p>
                            <h3>{edu.institution}</h3>
                            <p>{edu.degree}</p>
                            <p className="tp-education-detail">{edu.detail}</p>
                        </article>
                    ))}
                </section>

                <section id="faq" data-scene="faq" className="tp-section" aria-labelledby="faq-heading">
                    <SectionLabel number="07" tag="KNOWLEDGE_BASE" />
                    <h2 id="faq-heading">
                        FREQUENTLY ASKED QUESTIONS<span>.</span>
                    </h2>
                    <p className="tp-section-lead">
                        Clear answers on pricing, timelines, POS systems, Substantial CMS ownership, and SEO setup.
                    </p>
                    <div className="tp-faq-list">
                        {FAQS.map((item, idx) => (
                            <details className="tp-faq-item" key={item.q} open={idx === 0}>
                                <summary className="tp-faq-trigger">
                                    <span className="tp-faq-q">{item.q}</span>
                                    <span className="tp-faq-plus" aria-hidden="true">
                                        +
                                    </span>
                                </summary>
                                <p className="tp-faq-a">{item.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section
                    id="contact"
                    data-scene="contact"
                    className="tp-section tp-contact"
                    aria-labelledby="contact-heading"
                >
                    <SectionLabel number="08" tag="UPLINK_TERMINAL" />
                    <div className="tp-contact-grid">
                        <div className="tp-contact-info">
                            <p className="tp-availability">
                                <span className="tp-availability-dot" aria-hidden="true" />
                                {SITE.availability}
                            </p>
                            <h2 id="contact-heading">
                                {CONTACT.heading.toUpperCase()}
                                <span>.</span>
                            </h2>
                            <p className="tp-contact-body">{CONTACT.body}</p>
                            <div className="tp-contact-links">
                                <a className="tp-mail" href={`mailto:${CONTACT.email}`}>
                                    <span>{CONTACT.email}</span>
                                    <span aria-hidden="true">↗</span>
                                </a>
                                <CopyEmailButton email={CONTACT.email} />
                            </div>
                            <p className="tp-contact-location">{CONTACT.location}</p>
                        </div>

                        <InquiryForm />
                    </div>
                </section>
            </main>

            <footer className="tp-bottom">
                <div className="tp-bottom-brand">
                    <strong>{SITE.name.toUpperCase()}</strong>
                    <span>{CONTACT.tagline}</span>
                </div>
                <nav aria-label="Social links" className="tp-bottom-social">
                    {CONTACT.socials.map((s) => (
                        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                            {s.label}
                        </a>
                    ))}
                </nav>
                <div className="tp-bottom-meta">
                    <span>
                        © {SITE.copyrightYear} {SITE.name}. All rights reserved.
                    </span>
                    <a href="#top">BACK TO TOP ↑</a>
                </div>
            </footer>
        </div>
    );
}
