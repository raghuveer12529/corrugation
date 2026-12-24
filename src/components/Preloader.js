import React, { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion, stopScroll } from "../motion";
import "./Preloader.css";

/** First-visit intro: a corrugated box folds shut while a counter runs, then the curtain lifts. */
export default function Preloader({ onDone }) {
  const root = useRef(null);
  const count = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      onDone();
      return undefined;
    }
    stopScroll(true);
    const ctx = gsap.context(() => {
      const n = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          stopScroll(false);
          onDone();
        },
      });
      tl.from(".pl-box", { scale: 0.6, opacity: 0, duration: 0.6, ease: "back.out(1.6)" })
        .to(n, {
          v: 100,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, "0");
          },
        }, 0)
        .to(".pl-flap--l", { rotateY: 0, duration: 0.5, ease: "power3.inOut" }, 0.5)
        .to(".pl-flap--r", { rotateY: 0, duration: 0.5, ease: "power3.inOut" }, 0.7)
        .to(".pl-flap--t", { rotateX: 0, duration: 0.5, ease: "power3.inOut" }, 0.95)
        .to(".pl-flap--b", { rotateX: 0, duration: 0.5, ease: "power3.inOut" }, 1.15)
        .to(".pl-tape", { scaleX: 1, duration: 0.35, ease: "power2.out" }, 1.6)
        .from(".pl-word .w-i", { yPercent: 110, stagger: 0.05, duration: 0.8, ease: "expo.out" }, 0.3)
        .to(".pl-inner", { opacity: 0, y: -40, duration: 0.5, ease: "power2.in" }, 2.1)
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, 2.3);
    }, root);
    return () => {
      ctx.revert();
      stopScroll(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pl-inner">
        <div className="pl-box">
          <div className="pl-face" />
          <div className="pl-flap pl-flap--l" />
          <div className="pl-flap pl-flap--r" />
          <div className="pl-flap pl-flap--t" />
          <div className="pl-flap pl-flap--b" />
          <div className="pl-tape" />
        </div>
        <div className="pl-word split">
          {"SRI MARUTI PACKAGINGS".split(" ").map((w) => (
            <React.Fragment key={w}>
              <span className="w">
                <span className="w-i">{w}</span>
              </span>{" "}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="pl-count">
        <span ref={count}>000</span>
        <small>Est. 1997</small>
      </div>
    </div>
  );
}
