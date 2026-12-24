import React, { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../motion";
import { Split } from "../../motion/Split";
import logo from "../../smp.png";

const SPECS = [
  { k: "Construction", v: "3 ply & 5 ply corrugated board" },
  { k: "Strength", v: "Specified to your GSM, BF & bursting strength" },
  { k: "Print", v: "Up to 4-colour offset & lead-edge flexo" },
  { k: "Size", v: "Built to your exact measurements in mm" },
  { k: "MOQ", v: "1,000 pcs (5 ply) · 2,500 pcs (3 ply)" },
];

const Face = ({ side, children }) => (
  <div className={`cube__face cube__face--${side}`}>
    {children}
  </div>
);

/** A CSS-3D corrugated box that turns and opens its flaps as you scroll the spec list. */
export default function BoxSpec() {
  const ref = useRef(null);
  const cube = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Front (logo) face is toward the viewer for --ry between -90 and 90.
      const REST = -24;
      if (prefersReducedMotion()) {
        gsap.set(cube.current, { "--ry": REST, "--open": 0.85 });
        return;
      }
      // Spin in while the section arrives and land logo-forward when it is centred...
      gsap.fromTo(
        cube.current,
        { "--ry": REST - 300, "--open": 0 },
        {
          "--ry": REST,
          "--open": 1,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center center", scrub: 1 },
        }
      );
      // ...then only drift a little, so the logo stays in view while the specs scroll past.
      gsap.fromTo(
        cube.current,
        { "--ry": REST },
        {
          "--ry": REST + 30,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: ref.current, start: "center center", end: "bottom top", scrub: 1 },
        }
      );
      gsap.utils.toArray(".spec").forEach((row) => {
        gsap.from(row, {
          opacity: 0.15,
          x: 30,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 70%", toggleActions: "play none none reverse" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section boxspec section--light" ref={ref} aria-label="Built to your specification">
      <div className="container boxspec__grid">
        <div className="boxspec__stage">
          <div className="boxspec__sticky">
            <div className="scene">
              <div className="cube" ref={cube}>
                <Face side="front">
                  <img className="cube__logo" src={logo} alt="" />
                  <span className="cube__print">Sri Maruti Packagings · Hyderabad</span>
                  <i className="cube__flap cube__flap--major" />
                </Face>
                <Face side="back">
                  <span className="cube__arrows">↑↑</span>
                  <span className="cube__print">This side up · Handle with care</span>
                  <i className="cube__flap cube__flap--major" />
                </Face>
                <Face side="left">
                  <span className="cube__recycle">♻</span>
                  <i className="cube__flap cube__flap--minor" />
                </Face>
                <Face side="right">
                  <span className="cube__print cube__print--v">5 PLY · Made in India</span>
                  <i className="cube__flap cube__flap--minor" />
                </Face>
                <Face side="bottom" />
              </div>
              <div className="cube__shadow" />
            </div>
          </div>
        </div>

        <div className="boxspec__copy">
          <p className="eyebrow">Built to spec</p>
          <Split className="h2" text={"Your box,\n*your specification.*"} />
          <p className="lead muted boxspec__lead" data-reveal>
            Tell us what you ship and how it travels. We engineer the board, the print and the fold — then make it
            identically, run after run.
          </p>
          <dl className="specs">
            {SPECS.map((s, i) => (
              <div className="spec" key={s.k}>
                <dt>
                  <span>0{i + 1}</span>
                  {s.k}
                </dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
