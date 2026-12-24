import { useEffect, useLayoutEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis = null;

/** Smooth inertia scrolling, synced to GSAP's ticker so ScrollTrigger stays in lockstep. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis && lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
    };
  }, []);
}

export function scrollToTarget(target, opts = {}) {
  if (lenis) {
    lenis.scrollTo(target, { offset: -80, duration: 1.4, ...opts });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: opts.immediate ? "auto" : "smooth" });
  } else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el && el.scrollIntoView({ behavior: "smooth" });
  }
}

export function stopScroll(stop) {
  if (!lenis) {
    document.documentElement.style.overflow = stop ? "hidden" : "";
    return;
  }
  stop ? lenis.stop() : lenis.start();
}

/**
 * Wires the declarative reveal attributes inside `scopeRef`:
 *  - [data-reveal]            fade + rise when entering the viewport
 *  - [data-reveal="stagger"]  same, applied to each direct child in turn
 *  - .split .w-i              masked word-by-word headline reveal (see <Split/>)
 *  - [data-parallax="0.2"]    vertical drift while the element crosses the viewport
 *  - [data-scrub-words]       words light up one by one as you scroll through
 */
export function useReveals(scopeRef, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap.utils.toArray(".split").forEach((el) => {
        if (el.dataset.manual !== undefined) return;
        gsap.from(el.querySelectorAll(".w-i"), {
          yPercent: 110,
          rotate: 4,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        const stagger = el.dataset.reveal === "stagger";
        const targets = stagger ? el.children : el;
        gsap.from(targets, {
          y: 60,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: stagger ? 0.1 : 0,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray("[data-grow]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        const amt = parseFloat(el.dataset.parallax) || 0.2;
        gsap.fromTo(
          el,
          { yPercent: -amt * 50 },
          {
            yPercent: amt * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      gsap.utils.toArray("[data-scrub-words]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".sw"),
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 45%", scrub: true },
          }
        );
      });
    }, scopeRef);
    // Images/fonts can shift layout after mount; recompute trigger positions.
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
