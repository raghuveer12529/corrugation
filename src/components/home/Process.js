import React, { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../motion";
import { steps } from "../../data/content";

/** Pinned, horizontally scrolling story: reel → board → print → die-cut → finished box. */
export default function Process() {
  const ref = useRef(null);
  const track = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => "+=" + distance(),
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.to(".process__progress i", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: () => "+=" + distance(), scrub: true },
        });
        gsap.utils.toArray(".step__img img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8, scale: 1.2 },
            {
              xPercent: 8,
              scale: 1.05,
              ease: "none",
              scrollTrigger: { trigger: img.closest(".step"), containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            }
          );
        });
        gsap.utils.toArray(".step__body").forEach((body) => {
          gsap.from(body.children, {
            y: 40,
            opacity: 0,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: body, containerAnimation: tween, start: "left 75%" },
          });
        });
      });
      mm.add("(max-width: 899px)", () => {
        gsap.utils.toArray(".step").forEach((s) =>
          gsap.from(s, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 85%" } })
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="process" ref={ref} aria-label="How a box is made">
      <div className="process__track" ref={track}>
        <div className="process__intro">
          <p className="eyebrow">From reel to box</p>
          <h2 className="h2">
            Five steps.
            <br />
            <span className="accent">One flawless box.</span>
          </h2>
          <p className="lead">
            Every box we ship passes through an in-house line of world-class machinery. Scroll to follow the journey.
          </p>
          <div className="process__hint" aria-hidden="true">
            <span>Keep scrolling</span> <b>→</b>
          </div>
        </div>
        {steps.map((s) => (
          <article className="step" key={s.no}>
            <div className="step__img" data-cursor={s.title}>
              <img src={s.img} alt={s.title} loading="lazy" />
            </div>
            <div className="step__body">
              <span className="step__no">{s.no}</span>
              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="process__progress container" aria-hidden="true">
        <i />
      </div>
    </section>
  );
}
