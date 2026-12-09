import { SITE, SERVICES, STATS, WORK } from "@/lib/site";
import { educationData, experienceData, skillsData } from "@/lib/data";
import ContactFooter from "@/components/vane/ContactFooter";

const skillBars = skillsData.slice(0, 5);
const education = educationData[0];
const experience = experienceData.filter((item) => item.isVisible);

function formatPeriod(value: string | Date | null | undefined, fallback = "") {
    if (!value) return fallback;
    return value instanceof Date
        ? new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(value)
        : value;
}

function SectionLabel({ number }: { number: string }) {
    return <p className="tp-label"><span>//</span> SECTION_{number} <b>{number}</b></p>;
}

function Tag({ children }: { children: string }) {
    return <span className="tp-tag">{children}</span>;
}

export default function TerminalPortfolio() {
    return (
        <div className="terminal-root">
            <div className="tp-edge" aria-hidden="true" />
            <header className="tp-header">
                <nav className="tp-nav" aria-label="Main navigation">
                    <a className="tp-brand" href="#top"><span>&gt;</span> HASSAN_SARFRAZ</a>
                    <div className="tp-nav-right">
                        <a className="tp-icon-link" href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
                        <a className="tp-icon-link" href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
                        <a className="tp-nav-contact" href="#contact">[ CONTACT ]</a>
                    </div>
                </nav>
            </header>

            <main className="tp-main">
                <section id="top" className="tp-hero">
                    <SectionLabel number="01" />
                    <div className="tp-hero-copy">
                        <h1>HI ALL,<br />I’M HASSAN<br />SARFRAZ</h1>
                        <p className="tp-intro">I design and build fast, search-ready websites and web apps that turn visitors into paying enquiries.</p>
                        <div className="tp-actions">
                            <a className="tp-button" href="#work">[ EXPLORE MY WORK ]</a>
                            <a className="tp-icon-link" href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
                            <a className="tp-icon-link" href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
                        </div>
                    </div>
                    <dl className="tp-stats">
                        {STATS.slice(0, 3).map((stat) => (
                            <div className="tp-stat" key={stat.label}>
                                <dd>{stat.value}<span>{stat.suffix || (stat.value === 2 ? "+" : "")}</span></dd>
                                <dt>{stat.label}</dt>
                            </div>
                        ))}
                    </dl>
                </section>

                <section id="services" className="tp-section">
                    <SectionLabel number="02" />
                    <h2>WHAT I DO<span>.</span></h2>
                    <p className="tp-section-lead">Freelance web designer and full-stack developer creating fast, useful digital products for growing businesses.</p>
                    <div className="tp-service-list">
                        {SERVICES.map((service, index) => (
                            <article className="tp-service" key={service.id}>
                                <div className="tp-service-copy">
                                    <h3><span>&gt;</span> {service.title}</h3>
                                    <p>{service.text}</p>
                                </div>
                                <div className="tp-tags">{service.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                                <span className="tp-row-index">0{index + 1}</span>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="skills" className="tp-section">
                    <SectionLabel number="03" />
                    <h2>PROFICIENCY<span>.</span></h2>
                    <p className="tp-section-lead">Strong across responsive interfaces, modern web applications, and conversion-focused site performance.</p>
                    <div className="tp-skills">
                        {skillBars.map((skill) => (
                            <div className="tp-skill" key={skill.id}>
                                <div className="tp-skill-heading"><span>{skill.name.toUpperCase()}</span><b>{skill.proficiencyLevel}%</b></div>
                                <div className="tp-meter"><span style={{ width: `${skill.proficiencyLevel}%` }} /></div>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="education" className="tp-section">
                    <SectionLabel number="04" />
                    <h2>EDUCATION<span>.</span></h2>
                    {education && <article className="tp-education">
                        <span className="tp-prompt">[ {formatPeriod(education.startDate)} — {formatPeriod(education.endDate)} ]</span>
                        <h3>{education.institution}</h3>
                        <p>{education.degree} · {education.fieldOfStudy}</p>
                        {education.description && <p className="tp-education-detail">{education.description}</p>}
                    </article>}
                </section>

                <section id="experience" className="tp-section">
                    <SectionLabel number="05" />
                    <h2>EXPERIENCE<span>.</span></h2>
                    <div className="tp-experience-grid">
                        {experience.map((item) => (
                            <article className="tp-card tp-experience" key={item.id}>
                                <p className="tp-prompt">{formatPeriod(item.startDate)} — {formatPeriod(item.endDate, "Present")}</p>
                                <h3>{item.company || "Independent"}</h3>
                                <p className="tp-role">{item.position} <span>· {item.location}</span></p>
                                <ul>{item.responsibilities.split("\n").filter(Boolean).slice(0, 3).map((line) => <li key={line}>{line}</li>)}</ul>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="work" className="tp-section">
                    <SectionLabel number="06" />
                    <h2>PROJECTS<span>.</span></h2>
                    <div className="tp-project-grid">
                        {WORK.slice(0, 6).map((project, index) => (
                            <article className="tp-card tp-project" key={project.name}>
                                <p className="tp-prompt">[ PROJ_00{index + 1} ]</p>
                                <h3>{project.name}</h3>
                                <p>{project.summary}</p>
                                <div className="tp-tags">{project.stack.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                                <a href={project.url} target="_blank" rel="noreferrer">↗ VIEW PROJECT</a>
                            </article>
                        ))}
                    </div>
                </section>


                <ContactFooter />
            </main>
            <footer className="tp-bottom"><span>HASSAN_SARFRAZ</span><span>INDEPENDENT WEB DESIGN & DEVELOPMENT · LAHORE, PK</span><a href="#top">BACK TO TOP ↑</a></footer>
        </div>
    );
}



