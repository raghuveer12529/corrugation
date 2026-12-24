import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../../motion";
import { Split } from "../../motion/Split";
import Magnetic from "../../motion/Magnetic";
import { units, contact } from "../../data/content";

const MAX_CAP = Math.max(...units.map((u) => u.cap));

export function Units() {
  return (
    <section className="section units" aria-label="Our manufacturing units">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Our footprint</p>
            <Split className="h2" text={"Three units.\n*One standard.*"} />
          </div>
          <p className="lead" data-reveal>
            3,700 tonnes of corrugated packaging a month, from plants in Hyderabad and Rajahmundry — close to the
            customers we serve.
          </p>
        </div>
        <div className="units__list" data-reveal="stagger">
          {units.map((u) => (
            <div className="unit" key={u.no}>
              <span className="unit__no">{u.no}</span>
              <div className="unit__name">
                <h3>{u.name}</h3>
                <p className="muted">
                  {u.city} · Est. {u.est}
                </p>
              </div>
              <div className="unit__cap">
                <div className="unit__bar">
                  <i data-grow="" style={{ "--w": u.cap / MAX_CAP }} />
                </div>
                <p>
                  <strong>{u.cap.toLocaleString("en-IN")}</strong> tonnes / month
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full-bleed image that opens from a framed card to edge-to-edge as it scrolls in. */
export function Reveal() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bleed__frame",
        { clipPath: "inset(14% 10% 14% 10% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 10%", scrub: true },
        }
      );
      gsap.fromTo(
        ".bleed__frame img",
        { scale: 1.35 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="bleed on-dark" ref={ref} aria-label="Sustainability">
      <div className="bleed__frame">
        <img
          src="/images/band-warehouse.jpg"
          alt="Warehouse stacked with pallets of corrugated boxes"
          loading="lazy"
        />
        <div className="bleed__copy container">
          <p className="eyebrow">Made from paper</p>
          <Split className="display" text={"Renewable.\nRecyclable.\n*Responsible.*"} />
          <p className="lead" data-reveal>
            Corrugated board is one of the most recycled packaging materials in the world — strong enough for heavy
            industry, gentle on the planet.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section cta" aria-label="Get a quote">
      <div className="container cta__inner">
        <p className="eyebrow">Start a project</p>
        <Split as="h2" className="cta__title" text={"Let's build your\n*next box.*"} />
        <div className="cta__row" data-reveal>
          <Magnetic strength={0.5}>
            <Link to="/contact" className="cta__orb" data-cursor="Quote">
              Get a<br />
              quote
            </Link>
          </Magnetic>
          <div className="cta__alt">
            <p className="muted">Prefer to talk? Reach us directly.</p>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="link-arrow">
              <i className="fab fa-whatsapp" /> Chat on WhatsApp <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
