import React, { useRef } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { units, contact } from "../data/content";
import { useReveals } from "../motion";

export default function Footer() {
  const ref = useRef(null);
  useReveals(ref);

  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(
    "Enquiry from Website"
  )}&body=${encodeURIComponent("Hi, I would like to know more about...")}`;

  return (
    <footer className="pfoot on-dark" ref={ref}>
      <div className="container">
        <div className="pfoot__top">
          <div className="pfoot__intro">
            <p className="eyebrow">Sri Maruti Group</p>
            <p className="pfoot__tag">Corrugated packaging engineered in India since 1997.</p>
          </div>
          <nav className="pfoot__nav" aria-label="Footer">
            <Link to="/aboutus">About</Link>
            <Link to="/machinery">Machinery</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Get a quote</Link>
          </nav>
          <div className="pfoot__social">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fab fa-whatsapp" />
            </a>
            <a href={gmail} target="_blank" rel="noopener noreferrer" aria-label="Email">
              <i className="fa fa-envelope" />
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram" />
            </a>
          </div>
        </div>

        <div className="pfoot__units" data-reveal="stagger">
          {units.map((u) => (
            <div key={u.no} className="pfoot__unit">
              <h3>{u.no}</h3>
              <p className="pfoot__unit-name">{u.name}</p>
              <address>
                {u.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </div>
          ))}
        </div>
      </div>

      <div className="pfoot__mark" aria-hidden="true">
        <span>SRI MARUTI</span>
      </div>

      <div className="container pfoot__bottom">
        <p>© {new Date().getFullYear()} Sri Maruti Packagings. All rights reserved.</p>
        <p>Developed by Raghuveer (+91 9299659344)</p>
      </div>
    </footer>
  );
}
