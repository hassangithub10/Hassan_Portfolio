"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { isFinePointer, motionState, prefersReducedMotion } from "@/lib/motion";
import { scrollToTarget, setLenis } from "@/lib/scroll";

const FuturisticScene = dynamic(() => import("./FuturisticScene"), { ssr: false });

const TELEMETRY_SECTIONS = [
    { id: "top", code: "01", label: "Core" },
    { id: "services", code: "02", label: "Services" },
    { id: "skills", code: "03", label: "Stack" },
    { id: "work", code: "04", label: "Work" },
    { id: "process", code: "05", label: "Process" },
    { id: "experience", code: "06", label: "Experience" },
    { id: "faq", code: "07", label: "FAQ" },
    { id: "contact", code: "08", label: "Contact" },
] as const;

function subscribeReducedMotion(callback: () => void) {
    if (typeof window === "undefined") return () => {};
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
}

export default function FuturisticEffects() {
    const systemReduced = useSyncExternalStore(
        subscribeReducedMotion,
        prefersReducedMotion,
        () => false
    );
    const [manualPaused, setManualPaused] = useState<boolean | null>(null);
    const paused = manualPaused ?? systemReduced;
    const [activeSection, setActiveSection] = useState<string>("top");

    useEffect(() => {
        document.documentElement.dataset.fxPaused = paused ? "true" : "false";
    }, [paused]);

    useEffect(() => {
        const reduced = prefersReducedMotion();
        const motionDisabled = reduced || paused;

        if ("scrollRestoration" in history) {
            history.scrollRestoration = "manual";
        }

        // Reset counters immediately when motion is disabled
        const statValues = Array.from(document.querySelectorAll<HTMLElement>(".tp-stat-val[data-target]"));
        if (motionDisabled) {
            statValues.forEach((el) => {
                el.textContent = el.dataset.target ?? el.textContent;
            });
        }

        // Lenis smooth scroll
        let lenis: Lenis | null = null;
        if (!motionDisabled) {
            lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
            setLenis(lenis);
            lenis.on("scroll", ScrollTrigger.update);
        }

        let lastY = window.scrollY;
        const tick = (time: number, deltaTime: number) => {
            lenis?.raf(time * 1000);
            const y = window.scrollY;
            const dt = Math.max(deltaTime, 1) / 1000;
            motionState.velocity += ((y - lastY) / dt - motionState.velocity) * 0.12;
            motionState.scrollY = y;
            lastY = y;
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const onPointerMove = (e: PointerEvent) => {
            motionState.mouseX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
            motionState.mouseY = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        // Smooth anchor navigation
        const onAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
            if (!anchor) return;
            const hash = anchor.getAttribute("href");
            if (!hash || hash === "#") return;
            const dest = document.querySelector(hash);
            if (!dest) return;
            e.preventDefault();
            scrollToTarget(hash);
            if (history.replaceState) {
                history.replaceState(null, "", hash);
            }
        };
        document.addEventListener("click", onAnchorClick);

        // Active section tracking for HUD telemetry rail & nav links
        const sectionEls = TELEMETRY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
            (el): el is HTMLElement => Boolean(el)
        );
        const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".tp-nav-link"));

        const updateActive = () => {
            const probe = window.scrollY + window.innerHeight * 0.36;
            let current = TELEMETRY_SECTIONS[0].id as string;
            for (const el of sectionEls) {
                if (el.offsetTop <= probe) current = el.id;
            }
            setActiveSection(current);
            navLinks.forEach((link) => {
                const href = link.getAttribute("href");
                if (href === `#${current}`) {
                    link.setAttribute("data-active", "true");
                } else {
                    link.removeAttribute("data-active");
                }
            });
        };
        const activeRaf = requestAnimationFrame(updateActive);
        window.addEventListener("scroll", updateActive, { passive: true });

        // Progressive fallback for CSS Scroll-Driven shrinking header & progress bar
        const supportsScrollTimeline =
            typeof CSS !== "undefined" &&
            CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
        const navEl = document.querySelector<HTMLElement>(".tp-nav");
        const progressFill = document.querySelector<HTMLElement>(".tp-scroll-progress-fill");

        const onScrollFallback = () => {
            if (supportsScrollTimeline) return;
            const sy = window.scrollY;
            if (navEl) {
                const shrink = Math.min(1, sy / 140);
                navEl.style.setProperty("--tp-shrink", String(shrink));
            }
            if (progressFill) {
                const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
                progressFill.style.transform = `scaleX(${Math.min(1, Math.max(0, sy / max))})`;
            }
        };
        if (!supportsScrollTimeline) {
            onScrollFallback();
            window.addEventListener("scroll", onScrollFallback, { passive: true });
        }

        // Progressive fallback for CSS view-timeline parallax layers
        const supportsViewTimeline =
            typeof CSS !== "undefined" &&
            CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
        const parallaxWraps = Array.from(document.querySelectorAll<HTMLElement>(".fx-parallax-wrap"));
        const activeParallax = new Set<HTMLElement>();
        let parallaxObserver: IntersectionObserver | null = null;

        const updateParallaxFallback = () => {
            const vh = window.innerHeight;
            activeParallax.forEach((wrap) => {
                const rect = wrap.getBoundingClientRect();
                const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
                const layers = wrap.querySelectorAll<HTMLElement>(".fx-parallax-layer");
                layers.forEach((layer) => {
                    const depth = Number(layer.dataset.depth ?? "60");
                    const y = (0.5 - progress) * depth;
                    layer.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
                });
            });
        };

        if (!supportsViewTimeline && !motionDisabled && parallaxWraps.length > 0) {
            parallaxObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        const target = entry.target as HTMLElement;
                        if (entry.isIntersecting) activeParallax.add(target);
                        else activeParallax.delete(target);
                    });
                    updateParallaxFallback();
                },
                { threshold: 0 }
            );
            parallaxWraps.forEach((w) => parallaxObserver?.observe(w));
            window.addEventListener("scroll", updateParallaxFallback, { passive: true });
        }

        // GSAP 3D ScrollTrigger Choreography
        let ctx: gsap.Context | null = null;
        const tiltCleanups: Array<() => void> = [];

        if (!motionDisabled) {
            ctx = gsap.context(() => {
                // 1. Hero 3D entrance + scrub recession
                gsap.from(".tp-hero-stagger", {
                    y: 34,
                    z: -55,
                    rotateX: 13,
                    opacity: 0,
                    transformPerspective: 1200,
                    transformOrigin: "50% 0%",
                    duration: 1.0,
                    stagger: 0.08,
                    ease: "expo.out",
                    clearProps: "transform,opacity",
                });

                gsap.from(".tp-hero-visor", {
                    y: 42,
                    z: -90,
                    rotateY: -12,
                    rotateX: 8,
                    opacity: 0,
                    transformPerspective: 1300,
                    duration: 1.15,
                    delay: 0.16,
                    ease: "expo.out",
                    clearProps: "transform,opacity",
                });

                gsap.to(".tp-hero-copy", {
                    yPercent: -10,
                    z: -90,
                    rotateX: 6,
                    opacity: 0.25,
                    transformPerspective: 1200,
                    ease: "none",
                    scrollTrigger: {
                        trigger: "#top",
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    },
                });

                gsap.to(".tp-hero-visor", {
                    yPercent: -16,
                    z: 40,
                    rotateY: -7,
                    ease: "none",
                    scrollTrigger: {
                        trigger: "#top",
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    },
                });

                // 2. Hero delivery metrics counter animation
                statValues.forEach((el, index) => {
                    const targetNum = Number(el.dataset.target ?? "0");
                    if (Number.isNaN(targetNum)) return;
                    const proxy = { val: 0 };
                    el.textContent = "0";
                    gsap.to(proxy, {
                        val: targetNum,
                        duration: 1.4,
                        delay: index * 0.08,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: ".tp-stats",
                            start: "top 92%",
                            once: true,
                        },
                        onUpdate: () => {
                            el.textContent = String(Math.round(proxy.val));
                        },
                    });
                });

                // 3. Services 3D hinge unfold
                gsap.utils.toArray<HTMLElement>(".tp-service").forEach((row, i) => {
                    gsap.from(row, {
                        y: 36,
                        z: -45,
                        rotateX: -12,
                        opacity: 0,
                        transformPerspective: 1100,
                        transformOrigin: "50% 0%",
                        duration: 0.85,
                        delay: (i % 2) * 0.07,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                            trigger: row,
                            start: "top 88%",
                            once: true,
                        },
                    });
                });

                // 4. Skills 3D tiles + compositor scaleX bars
                gsap.from(".tp-skill", {
                    y: 26,
                    z: -35,
                    rotateX: 16,
                    scale: 0.95,
                    opacity: 0,
                    transformPerspective: 1000,
                    duration: 0.75,
                    stagger: { amount: 0.45, from: "start" },
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: ".tp-skills",
                        start: "top 86%",
                        once: true,
                    },
                });

                gsap.utils.toArray<HTMLElement>(".tp-meter-fill").forEach((bar) => {
                    gsap.from(bar, {
                        scaleX: 0,
                        duration: 1.05,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: bar,
                            start: "top 92%",
                            once: true,
                        },
                    });
                });

                // 5. Work 3D showcase cards + internal media parallax
                gsap.utils.toArray<HTMLElement>(".tp-project").forEach((card, i) => {
                    const sideAngle = i % 2 === 0 ? -9 : 9;
                    gsap.from(card, {
                        y: 48,
                        z: -65,
                        rotateX: 11,
                        rotateY: sideAngle,
                        opacity: 0,
                        transformPerspective: 1200,
                        transformOrigin: "50% 100%",
                        duration: 0.9,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 88%",
                            once: true,
                        },
                    });

                    const mediaImg = card.querySelector<HTMLElement>(".tp-project-media img");
                    if (mediaImg) {
                        gsap.fromTo(
                            mediaImg,
                            { yPercent: -7, scale: 1.14 },
                            {
                                yPercent: 7,
                                scale: 1.14,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: card,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: true,
                                },
                            }
                        );
                    }
                });

                // 6. Process 3D cascade + scrubbed connector rail
                const railFill = document.querySelector<HTMLElement>(".tp-process-rail-fill");
                if (railFill) {
                    gsap.fromTo(
                        railFill,
                        { scaleX: 0 },
                        {
                            scaleX: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: ".tp-process-grid",
                                start: "top 85%",
                                end: "bottom 65%",
                                scrub: 0.5,
                            },
                        }
                    );
                }

                gsap.from(".tp-process-card", {
                    y: 34,
                    z: -48,
                    rotateY: -12,
                    opacity: 0,
                    transformPerspective: 1100,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: ".tp-process-grid",
                        start: "top 86%",
                        once: true,
                    },
                });

                // 7. Experience & Education 3D reveal + subtle desktop parallax columns
                const expCards = gsap.utils.toArray<HTMLElement>(".tp-experience");
                expCards.forEach((card, i) => {
                    gsap.from(card, {
                        y: 36,
                        z: -40,
                        rotateX: 10,
                        opacity: 0,
                        transformPerspective: 1100,
                        duration: 0.85,
                        delay: i * 0.08,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 88%",
                            once: true,
                        },
                    });
                });

                const mm = gsap.matchMedia();
                mm.add("(min-width: 901px)", () => {
                    expCards.forEach((card, i) => {
                        const offset = i % 2 === 0 ? -14 : 14;
                        gsap.fromTo(
                            card,
                            { y: -offset },
                            {
                                y: offset,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: ".tp-experience-grid",
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: true,
                                },
                            }
                        );
                    });
                });

                gsap.from(".tp-education", {
                    y: 30,
                    z: -35,
                    rotateX: 8,
                    opacity: 0,
                    transformPerspective: 1100,
                    duration: 0.8,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: ".tp-education",
                        start: "top 90%",
                        once: true,
                    },
                });

                // 8. FAQ staggered entrance
                gsap.from(".tp-faq-item", {
                    x: -18,
                    opacity: 0,
                    duration: 0.65,
                    stagger: 0.06,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: ".tp-faq-list",
                        start: "top 86%",
                        once: true,
                    },
                });

                // 9. Contact 3D opposing split reveal
                gsap.from(".tp-contact-info", {
                    x: -24,
                    z: -40,
                    rotateY: 7,
                    opacity: 0,
                    transformPerspective: 1200,
                    duration: 0.85,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: "#contact",
                        start: "top 84%",
                        once: true,
                    },
                });

                gsap.from(".inquiry-card", {
                    x: 24,
                    z: -40,
                    rotateY: -7,
                    opacity: 0,
                    transformPerspective: 1200,
                    duration: 0.85,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: "#contact",
                        start: "top 84%",
                        once: true,
                    },
                });
            });

            // 10. Interactive 60fps Pointer 3D Tilt + Radial Holographic Spotlight
            if (isFinePointer()) {
                const tiltNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt-3d]"));
                tiltNodes.forEach((node) => {
                    const maxTilt = Number(node.dataset.tilt3d ?? "7");
                    const rx = gsap.quickTo(node, "rotateX", { duration: 0.35, ease: "power3.out" });
                    const ry = gsap.quickTo(node, "rotateY", { duration: 0.35, ease: "power3.out" });
                    gsap.set(node, { transformPerspective: 1100, transformStyle: "preserve-3d" });

                    const onMove = (e: PointerEvent) => {
                        const r = node.getBoundingClientRect();
                        if (!r.width || !r.height) return;
                        const px = (e.clientX - r.left) / r.width;
                        const py = (e.clientY - r.top) / r.height;
                        node.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
                        node.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
                        rx((0.5 - py) * maxTilt * 2);
                        ry((px - 0.5) * maxTilt * 2);
                    };

                    const onLeave = () => {
                        rx(0);
                        ry(0);
                    };

                    node.addEventListener("pointermove", onMove);
                    node.addEventListener("pointerleave", onLeave);
                    tiltCleanups.push(() => {
                        node.removeEventListener("pointermove", onMove);
                        node.removeEventListener("pointerleave", onLeave);
                        gsap.set(node, { clearProps: "rotateX,rotateY,transformPerspective,transformStyle" });
                    });
                });
            }
        }

        const onLoadRefresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoadRefresh);
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
            cancelAnimationFrame(activeRaf);
            ctx?.revert();
            tiltCleanups.forEach((fn) => fn());
            gsap.ticker.remove(tick);
            window.removeEventListener("pointermove", onPointerMove);
            document.removeEventListener("click", onAnchorClick);
            window.removeEventListener("scroll", updateActive);
            window.removeEventListener("scroll", onScrollFallback);
            window.removeEventListener("scroll", updateParallaxFallback);
            window.removeEventListener("load", onLoadRefresh);
            parallaxObserver?.disconnect();
            lenis?.destroy();
            setLenis(null);
        };
    }, [paused]);

    return (
        <>
            <FuturisticScene paused={paused} />

            {/* Top HUD Scroll Progress Telemetry Bar */}
            <div className="tp-scroll-progress" aria-hidden="true">
                <div className="tp-scroll-progress-fill" />
            </div>

            {/* Right-edge HUD Section Telemetry Rail */}
            <aside className="tp-hud-rail" aria-label="Section navigation telemetry">
                <ol className="tp-hud-rail-list">
                    {TELEMETRY_SECTIONS.map((sec) => {
                        const isActive = activeSection === sec.id;
                        return (
                            <li key={sec.id}>
                                <a
                                    href={`#${sec.id}`}
                                    data-active={isActive ? "true" : undefined}
                                    aria-current={isActive ? "location" : undefined}
                                    className="tp-hud-rail-item"
                                >
                                    <span className="tp-hud-rail-label">{sec.label}</span>
                                    <span className="tp-hud-rail-code">{sec.code}</span>
                                    <span className="tp-hud-rail-dot" aria-hidden="true" />
                                </a>
                            </li>
                        );
                    })}
                </ol>
            </aside>

            {/* Accessible Motion / 3D Effects Toggle (WCAG 2.2.2 Pause, Stop, Hide) */}
            <div className="tp-fx-dock">
                <button
                    type="button"
                    onClick={() => setManualPaused((prev) => !(prev ?? systemReduced))}
                    className="tp-fx-toggle"
                    aria-label={paused ? "Resume 3D and scroll animations" : "Pause 3D and scroll animations"}
                >
                    <span className="tp-fx-dot" data-paused={paused ? "true" : "false"} aria-hidden="true" />
                    <span>{paused ? "3D_FX: PAUSED" : "3D_FX: ACTIVE"}</span>
                </button>
            </div>
        </>
    );
}
