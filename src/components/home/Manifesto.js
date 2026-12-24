import React from "react";
import { Link } from "react-router-dom";
import { ScrubWords } from "../../motion/Split";

export default function Manifesto() {
  return (
    <section className="section manifesto" aria-label="Who we are">
      <div className="container manifesto__grid">
        <div>
          <p className="eyebrow">Who we are</p>
          <ScrubWords
            className="manifesto__text"
            text="Since 1997 we have turned kraft paper into packaging that protects what matters — engineered for strength, printed with precision and delivered on time, every time."
          />
          <div className="manifesto__meta" data-reveal="stagger">
            <p className="muted">
              Three manufacturing units across Telangana and Andhra Pradesh, a fully automatic 5 ply corrugation line and
              a team of 80+ specialists — all working to one standard.
            </p>
            <Link to="/aboutus" className="link-arrow">
              Our story <span>→</span>
            </Link>
          </div>
        </div>
        <figure className="manifesto__media" data-cursor="Since 1997">
          <div className="manifesto__img" data-parallax="0.25">
            <img src="/images/boxes-kraft-wall.jpg" alt="Stacked corrugated boxes" loading="lazy" />
          </div>
          <figcaption>3 &amp; 5 ply · Made in India</figcaption>
        </figure>
      </div>
    </section>
  );
}
