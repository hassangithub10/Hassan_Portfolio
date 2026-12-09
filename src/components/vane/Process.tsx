"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { Eyebrow, Reveal, RevealText } from "./Reveal";
import { PROCESS_SECTION } from "./content";

export default function Process() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            const line = el.querySelector<HTMLElement>(".process-track-fill");
            if (line) {
                gsap.fromTo(
                    line,
                    { scaleX: 0 },
                    {
                        scaleX: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 75%",
                            end: "bottom 65%",
                            scrub: 0.7,
                        },
                    }
                );
            }
        }, el);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="process"
            ref={sectionRef}
            data-scene="process"
            data-merge-section=""
            className="section relative w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28 xl:px-12"
        >
            <Eyebrow>{PROCESS_SECTION.eyebrow}</Eyebrow>
            <RevealText as="h2" text={PROCESS_SECTION.heading} className="h-plain" />

            <div className="process-track mt-10 hidden lg:block" aria-hidden="true">
                <span className="process-track-fill" />
            </div>

            <ol className="process-grid mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
                {PROCESS_SECTION.steps.map((step, i) => (
                    <Reveal as="li" key={step.title} y={32} duration={540} delay={i * 90} className="process-card">
                        <span className="process-num">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="process-title">{step.title}</h3>
                        <p className="process-text">{step.text}</p>
                    </Reveal>
                ))}
            </ol>
        </section>
    );
}
