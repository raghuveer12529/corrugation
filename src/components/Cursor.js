import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../motion";

/** Two-part desktop cursor. Hovering [data-cursor="View"] shows that label inside the ring. */
export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  const enabled =
    typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion();

  useEffect(() => {
    if (!enabled) return undefined;
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1 });
    gsap.set([ring.current, dot.current], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const move = (e) => {
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    const over = (e) => {
      const labelled = e.target.closest("[data-cursor]");
      setLabel(labelled ? labelled.dataset.cursor : "");
      setHover(!labelled && !!e.target.closest("a, button, input, textarea, [role='button']"));
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ring} className={`cursor${hover ? " is-hover" : ""}${label ? " is-label" : ""}`} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
