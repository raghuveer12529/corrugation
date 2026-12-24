import React from "react";
import { Link } from "react-router-dom";
import "./sections.css";
import ProductArt from "./art/ProductArt";

/** Cards tilt toward the pointer; image floats on a paper panel. */
function TiltCard({ item, index, to }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${-y * 8}deg`);
    e.currentTarget.style.setProperty("--ry", `${x * 10}deg`);
    e.currentTarget.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <Link to={to} className="pcard" onPointerMove={onMove} onPointerLeave={onLeave} data-cursor="Enquire">
      <div className="pcard__media">
        {item.art ? <ProductArt kind={item.art} label={item.title} /> : <img src={item.img} alt={item.title} loading="lazy" />}
        <span className="pcard__tag">{item.tag}</span>
        <span className="pcard__idx">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="pcard__body">
        <h3>{item.title}</h3>
        {item.spec && <p>{item.spec}</p>}
      </div>
    </Link>
  );
}

export default function ProductGrid({ items, to = "/contact", variant = "" }) {
  return (
    <div className={`pgrid ${variant}`} data-reveal="stagger">
      {items.map((p, i) => (
        <TiltCard key={p.title} item={p} index={i} to={to} />
      ))}
    </div>
  );
}
