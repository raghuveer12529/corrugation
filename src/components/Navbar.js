import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";
import smp from "../smp.png";
import Magnetic from "../motion/Magnetic";
import { stopScroll } from "../motion";
import ThemeToggle from "./ThemeToggle";

// Pages whose top is a dark photo/video header; the bar uses light text over them.
const DARK_TOP = ["/", "/aboutus", "/machinery", "/products"];

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/aboutus", label: "About" },
  { to: "/machinery", label: "Machinery" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ ready = true }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const bar = useRef(null);
  const last = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setSolid(y > 40);
      setHidden(y > 300 && y > last.current + 2);
      if (y < last.current - 2) setHidden(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    stopScroll(open);
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  const overDark = !solid && !open && DARK_TOP.includes(pathname);
  const cls = ["pnav", overDark && "on-dark", solid && "is-solid", hidden && !open && "is-hidden", open && "is-open", ready && "is-ready"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls}>
      <div className="pnav__progress" ref={bar} />
      <div className="pnav__inner container">
        <Link to="/" className="pnav__brand" aria-label="Sri Maruti Packagings — home">
          <img src={smp} alt="" />
          <span>
            Sri Maruti
            <small>Packagings</small>
          </span>
        </Link>

        <nav className="pnav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => "pnav__link" + (isActive ? " active" : "")}>
              <span data-text={l.label}>{l.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="pnav__cta">
          <ThemeToggle />
          <Magnetic>
            <Link to="/contact" className="pbtn pbtn--kraft pnav__quote">
              Get a quote <span className="arrow">→</span>
            </Link>
          </Magnetic>
        </div>

        <div className="pnav__mobile-toggle">
          <ThemeToggle />
        </div>
        <button
          className="pnav__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="pnav__overlay" aria-hidden={!open}>
        <nav className="container" aria-label="Mobile">
          {LINKS.map((l, i) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="pnav__big" style={{ "--i": i }} tabIndex={open ? 0 : -1}>
              <small>0{i + 1}</small>
              {l.label}
            </NavLink>
          ))}
          <p className="pnav__overlay-foot" style={{ "--i": LINKS.length }}>
            Hyderabad · Rajahmundry — since 1997
          </p>
        </nav>
      </div>
    </header>
  );
}
