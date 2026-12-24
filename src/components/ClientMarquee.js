import React from "react";
import "./sections.css";
import { customers } from "../data/content";

const Row = ({ list, reverse }) => (
  <div className={`marquee${reverse ? " marquee--rev" : ""}`}>
    <div className="marquee__track">
      {[...list, ...list].map((c, i) => (
        <div className="logo-tile" key={i} aria-hidden={i >= list.length}>
          <img src={c.src} alt={i < list.length ? c.key : ""} loading="lazy" />
        </div>
      ))}
    </div>
  </div>
);

export default function ClientMarquee() {
  const half = Math.ceil(customers.length / 2);
  return (
    <div className="clients" aria-label="Our clients">
      <Row list={customers.slice(0, half)} />
      <Row list={customers.slice(half)} reverse />
    </div>
  );
}
