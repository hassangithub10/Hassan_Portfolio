"use client";

import { useEffect } from "react";
import WebGLScene from "@/components/cinema/WebGLScene";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ContactFooter from "./ContactFooter";
import Faq from "./Faq";
import Hero from "./Hero";
import Impact from "./Impact";
import Marquee from "./Marquee";
import Preloader from "./Preloader";
import Process from "./Process";
import ScrollRail from "./ScrollRail";
import Services from "./Services";
import SiteNav from "./SiteNav";
import SmoothScroll from "./SmoothScroll";
import Story from "./Story";
import Work from "./Work";

const REVEAL_DELAY = 2500;

/** Groups the words of each split heading by visual line and stores the index as --line. */
function measureLines() {
    document.querySelectorAll<HTMLElement>("[data-split]").forEach((h) => {
        let top = -1;
        let line = -1;
        h.querySelectorAll<HTMLElement>(".rt-w").forEach((w) => {
            const t = w.offsetTop;
            if (Math.abs(t - top) > 4) {
                top = t;
                line++;
            }
            (w.firstElementChild as HTMLElement | null)?.style.setProperty("--line", String(line));
        });
    });
}

export default function VaneApp() {
    useEffect(() => {
        const html = document.documentElement;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const root = document.documentElement;

        // Hero entrance, timed against the preloader wipe.
        const heroTimer = window.setTimeout(() => html.setAttribute("data-hero", "go"), reduced ? 0 : REVEAL_DELAY);

        // Scroll-triggered reveals: play once, no re-renders.
        const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-split]"));
        let io: IntersectionObserver | null = null;
        if (reduced) {
            els.forEach((e) => e.setAttribute("data-in", ""));
        } else {
            io = new IntersectionObserver((entries) => {
                for (const en of entries) {
                    if (!en.isIntersecting) continue;
                    en.target.setAttribute("data-in", "");
                    io?.unobserve(en.target);
                }
            });
            els.forEach((e) => io!.observe(e));
        }

        // Unified GSAP ScrollTrigger for atmosphere parallax and seamless section merging
        const ctx = reduced
            ? null
            : gsap.context(() => {
                  ScrollTrigger.create({
                      start: 0,
                      end: "max",
                      onUpdate: (self) => {
                          const p = self.progress;
                          root.style.setProperty("--atmo-x", `${78 - p * 54}%`);
                          root.style.setProperty("--atmo-y", `${24 + p * 54}%`);
                          root.style.setProperty("--atmo-x2", `${12 + p * 62}%`);
                          root.style.setProperty("--atmo-y2", `${76 - p * 42}%`);
                          root.style.setProperty("--atmo-ring-x", `${66 - p * 42}%`);
                          root.style.setProperty("--atmo-ring-y", `${48 + Math.sin(p * Math.PI * 2) * 9}%`);
                          root.style.setProperty("--atmo-rotation", `${p * 110}deg`);
                      },
                  });

                  document.querySelectorAll<HTMLElement>("[data-merge-section]").forEach((section) => {
                      gsap.fromTo(
                          section,
                          { y: 44, scale: 0.986, opacity: 0.72 },
                          {
                              y: 0,
                              scale: 1,
                              opacity: 1,
                              ease: "none",
                              transformOrigin: "center top",
                              scrollTrigger: {
                                  trigger: section,
                                  start: "top 96%",
                                  end: "top 38%",
                                  scrub: 0.75,
                              },
                          }
                      );
                  });
              });

        measureLines();
        document.fonts?.ready.then(measureLines);
        let rt = 0;
        const onResize = () => {
            clearTimeout(rt);
            rt = window.setTimeout(() => {
                measureLines();
                ScrollTrigger.refresh();
            }, 200);
        };
        window.addEventListener("resize", onResize);

        // Above 1920px, scale the root font-size up (damped) so the rem layout stays proportional.
        const FONT_BASE = 16;
        const BASE_W = 1920;
        const COEF = 0.6666;
        const adapt = () => {
            const reduction = ((BASE_W - window.innerWidth) / BASE_W) * 100 * COEF;
            const size = FONT_BASE - (FONT_BASE * reduction) / 100;
            if (size > FONT_BASE) html.style.fontSize = `${size}px`;
            else html.style.removeProperty("font-size");
        };
        adapt();
        window.addEventListener("resize", adapt);

        return () => {
            clearTimeout(heroTimer);
            clearTimeout(rt);
            io?.disconnect();
            ctx?.revert();
            window.removeEventListener("resize", onResize);
            window.removeEventListener("resize", adapt);
            ["--atmo-x", "--atmo-y", "--atmo-x2", "--atmo-y2", "--atmo-ring-x", "--atmo-ring-y", "--atmo-rotation"].forEach(
                (name) => root.style.removeProperty(name)
            );
            html.removeAttribute("data-hero");
            html.style.removeProperty("font-size");
        };
    }, []);

    return (
        <>
            <div className="vane-atmosphere" aria-hidden="true" />
            <WebGLScene />
            <SmoothScroll />
            <Preloader />
            <ScrollRail />
            <SiteNav />
            <main className="vane-main vane-content-layer">
                <Hero />
                <Marquee />
                <Story />
                <Services />
                <Work />
                <Impact />
                <Process />
                <Faq />
                <ContactFooter />
            </main>
        </>
    );
}
