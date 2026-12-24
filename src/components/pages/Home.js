import React, { useRef } from "react";
import { Link } from "react-router-dom";
import "../home/home.css";
import Hero from "../home/Hero";
import Stats from "../home/Stats";
import Manifesto from "../home/Manifesto";
import Process from "../home/Process";
import BoxSpec from "../home/BoxSpec";
import { Units, Reveal, CTA } from "../home/Closing";
import ProductGrid from "../ProductGrid";
import ClientMarquee from "../ClientMarquee";
import Certifications from "../Certifications";
import { Split } from "../../motion/Split";
import { useReveals, scrollToTarget } from "../../motion";
import { products } from "../../data/content";

export default function Home({ ready = true }) {
  const ref = useRef(null);
  const productsRef = useRef(null);
  useReveals(ref);

  return (
    <div ref={ref}>
      <Hero ready={ready} onExplore={() => scrollToTarget(productsRef.current)} />
      <Stats />
      <Manifesto />
      <Process />

      <section className="section section--light" ref={productsRef} aria-label="Products">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we make</p>
              <Split className="h2" text={"Packaging for\n*every journey.*"} />
            </div>
            <div data-reveal>
              <p className="lead muted">
                From single-wall shippers to heavy-duty export cartons, partitions and trays — all made in-house.
              </p>
              <Link to="/products" className="link-arrow" style={{ marginTop: "1.5rem" }}>
                View all products <span>→</span>
              </Link>
            </div>
          </div>
          <ProductGrid items={products.slice(0, 6)} />
        </div>
      </section>

      <BoxSpec />

      <section className="section" aria-label="Clients">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Trusted by</p>
              <Split className="h2" text={"India's leading\n*brands.*"} />
            </div>
            <p className="lead" data-reveal>
              Pharmaceutical, automotive, agrochemical and food companies rely on our packaging to move their products
              safely.
            </p>
          </div>
        </div>
        <ClientMarquee />
      </section>

      <Units />
      <Reveal />

      <section className="section" aria-label="Certifications">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Certified quality</p>
              <Split className="h2" text={"Audited.\n*Accredited.*"} />
            </div>
            <p className="lead" data-reveal>
              Our systems are certified to international standards for quality, environment, safety and automotive
              supply.
            </p>
          </div>
          <Certifications />
        </div>
      </section>

      <CTA />
    </div>
  );
}
