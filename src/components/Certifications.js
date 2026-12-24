import React from "react";
import "./sections.css";
import { certifications } from "../data/content";

/** Certificate badges that flip over on hover/focus to explain what each standard covers. */
export default function Certifications() {
  return (
    <div className="certs" data-reveal="stagger">
      {certifications.map((c) => (
        <div className="cert" key={c.title} tabIndex={0}>
          <div className="cert__inner">
            <div className="cert__front">
              <img src={c.img} alt={`${c.title} certificate`} loading="lazy" />
              <h3>{c.title}</h3>
              <p>{c.area}</p>
            </div>
            <div className="cert__back">
              <span className="eyebrow">{c.area}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
