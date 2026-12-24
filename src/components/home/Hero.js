import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../../motion";
import { Split } from "../../motion/Split";
import Magnetic from "../../motion/Magnetic";
import logo from "../../smp.png";

const TICKER = ["3 Ply Boxes", "5 Ply Boxes", "Die-Cut Shippers", "Offset Printing", "Flexo Printing", "Partitions", "Corrugated Sheets", "Liner Rolls"];

export default function Hero({ ready, onExplore }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.05 })
        .from(".hero__media", { scale: 1.35, duration: 2.4, ease: "expo.out" })
        .from(".hero__title .w-i", { yPercent: 115, rotate: 6, stagger: 0.07, duration: 1.3, ease: "expo.out" }, 0.15)
        .from("[data-hero-in]", { y: 30, opacity: 0, stagger: 0.1, duration: 1.1, ease: "power3.out" }, 0.7);

      const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero__media", { yPercent: 22, scale: 1.08, ease: "none", scrollTrigger: st });
      gsap.to(".hero__content", { yPercent: -35, opacity: 0, ease: "none", scrollTrigger: st });
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="hero on-dark" ref={ref} aria-label="Introduction">
      <div className="hero__media">
        <video
          className="hero__video"
          src="/videos/hero-factory.mp4"
          poster="/images/hero-factory-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
      <div className="hero__shade" />

      <div className="hero__content container">
        <p className="hero__brand" data-hero-in>
          <span className="hero__rule" aria-hidden="true" />
          Sri Maruti Packagings
          <span className="hero__dot" aria-hidden="true" />
          <span className="hero__est">Est. 1997</span>
        </p>
        <Split as="h1" manual className="hero__title display" text={"Where innovation\nmeets *corrugation.*"} />
        <div className="hero__foot">
          <p className="lead" data-hero-in>
            Precision-engineered 3 & 5 ply corrugated boxes, sheets and die-cut shippers — trusted by India's leading
            pharma, automotive and FMCG brands.
          </p>
          <div className="hero__btns" data-hero-in>
            <Magnetic>
              <button className="pbtn" onClick={onExplore}>
                Explore products <span className="arrow">→</span>
              </button>
            </Magnetic>
            <Magnetic>
              <Link to="/contact" className="pbtn pbtn--ghost">
                Get a quote
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="hero__seal" data-hero-in>
        <svg viewBox="0 0 168 168" role="img" aria-label="Sri Maruti Packagings, established 1997">
          <defs>
            <path id="hero-seal-path" d="M84,84 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
          </defs>
          <circle cx="84" cy="84" r="82" className="hero__seal-bg" />
          <circle cx="84" cy="84" r="46" className="hero__seal-ring" />
          <g className="hero__seal-text">
            <text>
              <textPath href="#hero-seal-path" textLength="386" lengthAdjust="spacing">SRI MARUTI PACKAGINGS · EST. 1997 ·</textPath>
            </text>
          </g>
          <image href={logo} x="66" y="62" width="36" height="44" />
        </svg>
      </div>

      <div className="hero__scroll" data-hero-in aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>

      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>
              {t} <b>✦</b>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
