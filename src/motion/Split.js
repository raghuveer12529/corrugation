import React from "react";

/**
 * Renders text as masked words so useReveals can slide each word up from below.
 * Use "\n" in `text` to force a line break. Words wrapped in *asterisks* get the accent style.
 */
export function Split({ text, as: Tag = "h2", className = "", manual = false, ...rest }) {
  const lines = text.split("\n");
  let inAccent = false;
  return (
    <Tag className={`split ${className}`} aria-label={text.replace(/\*/g, "").replace(/\n/g, " ")} data-manual={manual ? "" : undefined} {...rest}>
      {lines.map((line, li) => (
        <span className="split-line" key={li} aria-hidden="true">
          {line.split(" ").map((word, wi) => {
            if (word.startsWith("*")) inAccent = true;
            const accent = inAccent;
            if (word.slice(1).includes("*") || (word.endsWith("*") && word.length > 1)) inAccent = false;
            const clean = word.replace(/\*/g, "");
            return (
              <React.Fragment key={wi}>
                <span className="w">
                  <span className={`w-i${accent ? " accent" : ""}`}>{clean}</span>
                </span>{" "}
              </React.Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/** Words that brighten one by one as the paragraph is scrolled through. */
export function ScrubWords({ text, as: Tag = "p", className = "" }) {
  return (
    <Tag className={className} data-scrub-words="">
      {text.split(" ").map((w, i) => (
        <span className="sw" key={i}>
          {w}{" "}
        </span>
      ))}
    </Tag>
  );
}
