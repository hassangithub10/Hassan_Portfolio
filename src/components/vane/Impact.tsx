"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { STATS } from "@/lib/site";
import { Eyebrow, Reveal, RevealText } from "./Reveal";
import { IMPACT } from "./content";

export default function Impact() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            const nums = el.querySelectorAll<HTMLElement>("[data-count-to]");
            nums.forEach((node) => {
                const target = Number(node.dataset.countTo || "0");
                const suffix = node.dataset.countSuffix || "";
                const counter = { val: 0 };

                gsap.to(counter, {
                    val: target,
                    duration: 1.4,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: node,
                        start: "top 86%",
                        once: true,
                    },
                    onUpdate: () => {
                        node.textContent = `${Math.round(counter.val)}${suffix}`;
                    },
                });
            });
        }, el);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="impact"
            ref={sectionRef}
            data-scene="proof"
            data-merge-section=""
            className="section relative w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28 xl:px-12"
        >
            <Eyebrow>{IMPACT.eyebrow}</Eyebrow>
            <RevealText as="h2" text={IMPACT.heading} className="h-plain" />
            <dl className="stats">
                {STATS.map((s, i) => (
                    <Reveal key={s.label} y={32} duration={560} delay={i * 110} className="stat">
                        <dd
                            className="stat-fig"
                            data-count-to={s.value}
                            data-count-suffix={s.suffix}
                        >
                            {s.value}
                            {s.suffix}
                        </dd>
                        <dt className="stat-label">{s.label}</dt>
                    </Reveal>
                ))}
            </dl>
        </section>
    );
}
