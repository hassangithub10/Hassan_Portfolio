"use client";

import type { MouseEvent } from "react";
import { scrollToTarget } from "@/lib/scroll";
import { BRAND, HERO } from "./content";

function Letters({ text }: { text: string }) {
    return (
        <span className="hn-line" aria-hidden="true">
            {[...text].map((c, i) => (
                <span key={`${c}-${i}`} className="hn-ch" style={{ animationDelay: `${i * 24}ms` }}>
                    {c}
                </span>
            ))}
        </span>
    );
}

export default function Hero() {
    const goTo = (target: string) => (e: MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        scrollToTarget(target);
    };

    return (
        <section id="top" data-scene="home" className="hero relative isolate w-full overflow-hidden">
            <div className="hero-motion" aria-hidden="true">
                <span className="hero-orbit" />
                <span className="hero-crosshair">HS <i /> 2026</span>
            </div>

            <h1 className="hero-name">
                <span className="v-sr">{HERO.h1Text}</span>
                <Letters text={BRAND.first} />
                <Letters text={BRAND.last} />
            </h1>

            <div className="hero-top">
                <div className="hero-role-col">
                    <p className="availability-pill">
                        <span className="availability-dot" aria-hidden="true" />
                        {HERO.availability}
                    </p>
                    <p className="hero-roles mt-4">
                        {HERO.roles.map((role) => <span key={role} className="role"><span className="role-i">{role}</span></span>)}
                    </p>
                </div>

                <div className="hero-intro-col">
                    <p className="hero-desc">{HERO.description}</p>
                    <div className="hero-actions">
                        <a href="#contact" onClick={goTo("#contact")} className="btn-accent">
                            {HERO.primaryCta} <span aria-hidden="true">↗</span>
                        </a>
                        <a href="#services" onClick={goTo("#services")} className="btn-ghost-vane">
                            {HERO.secondaryCta}
                        </a>
                    </div>
                </div>
            </div>

            <div className="hero-cue"><span className="hero-cue-rule" />{HERO.cue}</div>
        </section>
    );
}
