import React, { useRef } from "react";
import "./AboutUs.css";
import "../home/home.css";
import PageHero from "../PageHero";
import Certifications from "../Certifications";
import { Units, CTA } from "../home/Closing";
import { useReveals } from "../../motion";
import { Split, ScrubWords } from "../../motion/Split";

const WHY = [
  { t: "Quality products", d: "Board and boxes tested to your specification, every batch." },
  { t: "Timely deliveries", d: "Three plants and in-house machinery keep lead times short." },
  { t: "Competitive rates", d: "Scale and automation, passed on as fair pricing." },
  { t: "Reliability", d: "Nearly three decades of long-term customer relationships." },
  { t: "Professionalism", d: "Clear communication from enquiry to dispatch." },
];

const TEAM = [
  { name: "I Srinivas Rao", role: "Managing Director" },
  { name: "I Sai Teja", role: "Managing Director" },
  { name: "I Siva Teja", role: "Marketing Representative" },
];

export default function AboutUs() {
  const ref = useRef(null);
  useReveals(ref);

  return (
    <article ref={ref} className="about">
      <PageHero
        eyebrow="About us"
        title={"Corrugation,\n*perfected since 1997.*"}
        img="/images/page-about.jpg"
      />

      <section className="section">
        <div className="container about__intro">
          <p className="eyebrow">Our story</p>
          <ScrubWords
            className="manifesto__text"
            text="We are a corrugated box manufacturer known for quality, service and on-time delivery. Our aim is simple: understand what each customer ships, and recommend the packaging that protects it best."
          />
          <p className="lead" data-reveal>
            As members of the corrugation association, we stay close to new innovations and product standards in the
            industry — and bring them to every order.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container about__mission">
          <div>
            <p className="eyebrow">Our mission</p>
            <Split className="h2" text={"Expand steadily.\n*Automate everything.*"} />
          </div>
          <p className="lead muted" data-reveal>
            Sri Maruti Packagings is on a mission to expand gradually and automate the entire production workflow — to
            give our customers top-of-the-line, fault-resistant products.
          </p>
        </div>
      </section>

      <Units />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Why choose us</p>
              <Split className="h2" text={"Five reasons\n*customers stay.*"} />
            </div>
          </div>
          <ol className="why" data-reveal="stagger">
            {WHY.map((w, i) => (
              <li key={w.t}>
                <span>0{i + 1}</span>
                <h3>{w.t}</h3>
                <p className="muted">{w.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Certified quality</p>
              <Split className="h2" text={"Audited.\n*Accredited.*"} />
            </div>
          </div>
          <Certifications />
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Leadership</p>
              <Split className="h2" text={"The people\n*behind the box.*"} />
            </div>
          </div>
          <div className="team" data-reveal="stagger">
            {TEAM.map((m) => (
              <div className="member" key={m.name}>
                <div className="member__img">
                  <img src="/images/profilePic.webp" alt={`${m.name}, ${m.role}`} loading="lazy" />
                </div>
                <h3>{m.name}</h3>
                <p className="muted">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </article>
  );
}
