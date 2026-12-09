"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { MARQUEE_WORDS } from "./content";

export default function Marquee() {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = rootRef.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            const track = el.querySelector<HTMLElement>(".mq-track");
            if (!track) return;

            gsap.to(track, {
                xPercent: -12,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.75,
                },
            });
        }, el);

        return () => ctx.revert();
    }, []);

    const track = (hidden: boolean) =>
        MARQUEE_WORDS.map((w, i) => (
            <span key={`${hidden}-${w}`} className="mq-item" aria-hidden={hidden || undefined}>
                <span className={`mq-word ${i % 2 === 1 ? "mq-word--outline" : ""}`}>{w}</span>
                <span className="mq-dot" />
            </span>
        ));

    return (
        <section ref={rootRef} className="marquee" aria-label="Operating principles">
            <div className="mq-track">
                {track(false)}
                {track(true)}
            </div>
        </section>
    );
}
