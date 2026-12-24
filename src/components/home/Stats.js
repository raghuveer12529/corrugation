import React, { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../motion";
import { stats } from "../../data/content";

const fmt = (n) => Math.round(n).toLocaleString("en-IN");

export default function Stats() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const els = ref.current.querySelectorAll("[data-count]");
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      els.forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          onUpdate: () => (el.textContent = fmt(o.v)),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      gsap.from(".stat", {
        y: 50,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      });
      gsap.from(".stat__bar", {
        scaleX: 0,
        stagger: 0.08,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="stats" ref={ref} aria-label="Sri Maruti in numbers">
      <div className="container stats__grid">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat__bar" />
            <p className="stat__num">
              <span data-count={s.value}>{fmt(s.value)}</span>
              <em>{s.suffix}</em>
            </p>
            <p className="stat__label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
