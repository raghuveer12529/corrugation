import React, { useRef } from "react";
import PageHero from "../PageHero";
import ProductGrid from "../ProductGrid";
import BoxSpec from "../home/BoxSpec";
import { CTA } from "../home/Closing";
import "../home/home.css";
import { useReveals } from "../../motion";
import { products } from "../../data/content";

export default function Products() {
  const ref = useRef(null);
  useReveals(ref);
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Products"
        title={"Packaging for\n*every journey.*"}
        lead="Boxes, sheets, trays, partitions and rolls — engineered in 3 and 5 ply to protect what you ship."
        img="/images/page-products.jpg"
      />
      <section className="section section--light">
        <div className="container">
          <ProductGrid items={products} />
        </div>
      </section>
      <BoxSpec />
      <CTA />
    </div>
  );
}
