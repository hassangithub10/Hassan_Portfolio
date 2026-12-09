"use client";

import { useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";

const CHAPTERS = [
    { id: "top", label: "Intro" },
    { id: "story", label: "Why Me" },
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "impact", label: "Impact" },
    { id: "process", label: "Process" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Hire Me" },
];

export default function ScrollRail() {
    const [activeId, setActiveId] = useState("top");

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            gsap.to(".scroll-progress-bar", {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                    start: 0,
                    end: "max",
                    scrub: 0.25,
                },
            });

            CHAPTERS.forEach(({ id }) => {
                const target = document.getElementById(id);
                if (!target) return;
                ScrollTrigger.create({
                    trigger: target,
                    start: "top 48%",
                    end: "bottom 48%",
                    onEnter: () => setActiveId(id),
                    onEnterBack: () => setActiveId(id),
                });
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <>
            <div className="scroll-progress" aria-hidden="true">
                <span className="scroll-progress-bar" />
            </div>

            <nav className="chapter-rail" aria-label="Section progress">
                <ul>
                    {CHAPTERS.map((c, idx) => {
                        const isActive = activeId === c.id;
                        return (
                            <li key={c.id}>
                                <button
                                    type="button"
                                    onClick={() => scrollToTarget(c.id === "top" ? 0 : `#${c.id}`)}
                                    data-active={isActive ? "" : undefined}
                                    aria-current={isActive ? "location" : undefined}
                                    className="chapter-dot-btn"
                                    title={c.label}
                                >
                                    <span className="chapter-label">
                                        {String(idx + 1).padStart(2, "0")} · {c.label}
                                    </span>
                                    <span className="chapter-dot" aria-hidden="true" />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
}
