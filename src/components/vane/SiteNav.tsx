"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { getLenis, scrollToTarget } from "@/lib/scroll";
import { BRAND, NAV_LINKS } from "./content";

export default function SiteNav() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const st = ScrollTrigger.create({
            start: 48,
            onEnter: () => setScrolled(true),
            onLeaveBack: () => setScrolled(false),
        });
        return () => st.kill();
    }, []);

    useEffect(() => {
        const lenis = getLenis();
        if (open) lenis?.stop();
        else lenis?.start();
        document.documentElement.classList.toggle("menu-open", open);

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        if (open) window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.documentElement.classList.remove("menu-open");
        };
    }, [open]);

    const go = (href: string) => (e: MouseEvent) => {
        e.preventDefault();
        setOpen(false);
        requestAnimationFrame(() => (href === "#top" ? scrollToTarget(0) : scrollToTarget(href)));
    };

    return (
        <header className="nav" data-scrolled={scrolled ? "" : undefined}>
            <nav className="nav-inner" aria-label="Primary">
                <a href="#top" onClick={go("#top")} className="nav-logo" aria-label={`${BRAND.full}, back to top`}>
                    <span className="nav-badge">{BRAND.monogram}</span>
                    <span className="nav-name">{BRAND.full}</span>
                </a>

                <ul className="nav-links">
                    {NAV_LINKS.map((l) => (
                        <li key={l.href}>
                            <a href={l.href} onClick={go(l.href)} className="nav-link">
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-3">
                    <a href="#contact" onClick={go("#contact")} className="nav-cta hidden md:inline-flex">
                        Hire me <span aria-hidden="true">↗</span>
                    </a>

                    <button
                        type="button"
                        className="burger"
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="mobile-nav-drawer"
                        data-open={open ? "" : undefined}
                        onClick={() => setOpen((o) => !o)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </nav>

            {open && (
                <div id="mobile-nav-drawer" className="menu" data-open="" role="dialog" aria-modal="true" aria-label="Mobile navigation">
                    <ul>
                        {NAV_LINKS.map((l, i) => (
                            <li key={l.href} style={{ transitionDelay: `${80 + i * 60}ms` }}>
                                <a href={l.href} onClick={go(l.href)}>
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
