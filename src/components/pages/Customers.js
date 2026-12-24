import React, { useRef } from "react";
import PageHero from "../PageHero";
import ProductGrid from "../ProductGrid";
import { CTA } from "../home/Closing";
import "../home/home.css";
import { useReveals } from "../../motion";
import { Split } from "../../motion/Split";
import { machines } from "../../data/content";

/** Machinery page (served at /machinery; /customers redirects here). */
export default function Machinery() {
  const ref = useRef(null);
  useReveals(ref);
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Machinery"
        title={"Built on\n*world-class machines.*"}
        lead="A fully automatic corrugation plant, Bobst die-cutting, offset and flexo printing and high-speed finishing — all under our own roof."
        img="/images/page-machinery.jpg"
      />
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our line</p>
              <Split className="h2" text={"Premium manufacturing\n*solutions.*"} />
            </div>
            <p className="lead muted" data-reveal>
              Every stage, from reel to finished carton, runs in-house — so quality, lead times and costs stay in our
              control, and yours.
            </p>
          </div>
          <ProductGrid items={machines.map((m) => ({ ...m, spec: null }))} variant="pgrid--machines" />
        </div>
      </section>
      <CTA />
    </div>
  );
}
