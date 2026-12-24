import React, { useEffect, useId, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../motion";

const KEY = "smp-theme";
const current = () => document.documentElement.dataset.theme || "dark";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f6f2ec" : "#0b0c0e");
  try {
    localStorage.setItem(KEY, theme);
  } catch (e) {
    /* storage unavailable: theme still applies for this visit */
  }
  window.dispatchEvent(new CustomEvent("smp-theme", { detail: theme }));
}

/** Sun/moon switch. The new theme spreads out in a circle from the button where the browser supports it. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(current);
  const maskId = `tt-mask-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const sync = (e) => setTheme(e.detail);
    window.addEventListener("smp-theme", sync);
    return () => window.removeEventListener("smp-theme", sync);
  }, []);

  const toggle = (e) => {
    const next = current() === "dark" ? "light" : "dark";
    if (!document.startViewTransition || prefersReducedMotion()) {
      applyTheme(next);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const t = document.startViewTransition(() => flushSync(() => applyTheme(next)));
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  const light = theme === "light";
  return (
    <button
      type="button"
      className={`theme-toggle${light ? " is-light" : ""}`}
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      title={light ? "Dark theme" : "Light theme"}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <mask id={maskId}>
          <rect width="24" height="24" fill="#fff" />
          <circle className="tt-bite" cx="17" cy="7" r="6" fill="#000" />
        </mask>
        <circle className="tt-core" cx="12" cy="12" r="6" mask={`url(#${maskId})`} fill="currentColor" />
        <g className="tt-rays" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.6" y1="4.6" x2="6" y2="6" />
          <line x1="18" y1="18" x2="19.4" y2="19.4" />
          <line x1="4.6" y1="19.4" x2="6" y2="18" />
          <line x1="18" y1="6" x2="19.4" y2="4.6" />
        </g>
      </svg>
    </button>
  );
}
