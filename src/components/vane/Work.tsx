"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import LiquidImage from "./LiquidImage";
import { Eyebrow, Reveal, RevealText } from "./Reveal";
import { WORK_SECTION } from "./content";

export default function Work() {
    const { items } = WORK_SECTION;
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            const cards = el.querySelectorAll<HTMLElement>(".work-li");
            cards.forEach((card, idx) => {
                gsap.fromTo(
                    card,
                    { y: idx % 2 === 1 ? 42 : 16 },
                    {
                        y: idx % 2 === 1 ? -22 : -8,
                        ease: "none",
                        scrollTrigger: {
                            trigger: card,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 0.85,
                        },
                    }
                );

                const media = card.querySelector<HTMLElement>(".li-media");
                if (media) {
                    gsap.fromTo(
                        media,
                        { scale: 1.09, yPercent: -4 },
                        {
                            scale: 1.09,
                            yPercent: 4,
                            ease: "none",
                            scrollTrigger: {
                                trigger: card,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 0.75,
                            },
                        }
                    );
                }
            });
        }, el);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="work"
            ref={sectionRef}
            data-scene="work"
            data-merge-section=""
            className="section relative w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28 xl:px-12"
        >
            <div className="head-row flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                <div>
                    <Eyebrow>{WORK_SECTION.eyebrow}</Eyebrow>
                    <RevealText as="h2" text={WORK_SECTION.heading} className="h-work" />
                </div>
                <p className="label">{String(items.length).padStart(2, "0")} / Projects</p>
            </div>

            <ul className="work-grid grid w-full min-w-0 grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
                {items.map((w, i) => (
                    <Reveal as="li" key={w.name} y={60} duration={620} delay={i % 2 === 1 ? 120 : 0} className="work-li min-w-0 w-full">
                        <article className="work-card w-full min-w-0">
                            <LiquidImage
                                src={w.image}
                                alt={`${w.name} website screenshot`}
                                ratio="16 / 9"
                                maxScale={28}
                                sizes="(min-width: 768px) 45vw, 100vw"
                                position="center top"
                            />
                            <div className="work-row">
                                <div>
                                    <h3 className="work-name">{w.name}</h3>
                                    <p className="work-sum">{w.summary}</p>
                                </div>
                                <div className="work-meta">
                                    <p className="label">{w.stack[0]}</p>
                                    <a className="work-visit" href={w.url} target="_blank" rel="noreferrer noopener">
                                        Visit site ↗
                                    </a>
                                </div>
                            </div>
                            <p className="label work-cat">{w.industry}</p>
                        </article>
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}
