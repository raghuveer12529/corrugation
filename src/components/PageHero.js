import React from "react";
import { Split } from "../motion/Split";

/** Header for inner pages: parallax photo, eyebrow, masked headline. Use inside a scope that calls useReveals. */
export default function PageHero({ eyebrow, title, lead, img }) {
  return (
    <header className="page-hero on-dark">
      <div className="page-hero__media" data-parallax="0.3">
        <img src={img} alt="" />
      </div>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <Split as="h1" className="display" text={title} />
        {lead && (
          <p className="lead" data-reveal>
            {lead}
          </p>
        )}
      </div>
    </header>
  );
}
