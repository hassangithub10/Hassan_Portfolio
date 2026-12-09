"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";

/**
 * Lenis smooth scroll synchronized with GSAP ScrollTrigger via a single gsap.ticker clock.
 * Native touch scrolling is preserved on mobile so touch devices stay responsive.
 */
export default function SmoothScroll() {
    useEffect(() => {
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
        setLenis(lenis);

        lenis.on("scroll", ScrollTrigger.update);

        const tick = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis.off("scroll", ScrollTrigger.update);
            lenis.destroy();
            setLenis(null);
        };
    }, []);

    return null;
}
