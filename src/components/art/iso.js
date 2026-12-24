import React from "react";

/*
 * Tiny isometric toolkit shared by every product illustration, so all of them
 * share one camera, one light and one palette.
 *
 * World axes: x runs to the lower-right, y to the lower-left, z is up.
 * The camera looks from +x +y +z, so the visible faces of a block are
 * top (z max, lightest), left (y max, mid) and right (x max, darkest).
 */
export const COS = Math.cos(Math.PI / 6);

/** Project a 3D point to 2D screen coordinates. */
export const P = (x, y, z) => [(x - y) * COS, (x + y) * 0.5 - z];

/** Project a 3D direction (no translation). */
const V = (x, y, z) => [(x - y) * COS, (x + y) * 0.5 - z];

/** SVG "points" string for a list of 3D points. */
export const pts = (...list) => list.map((p) => P(...p).map((n) => +n.toFixed(2)).join(",")).join(" ");

/** Lighten (amt > 0) or darken (amt < 0) a hex colour. */
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255];
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  const [r, g, b] = ch.map((c) => Math.round((t - c) * p + c));
  return `rgb(${r},${g},${b})`;
}

/** One light for everything: from the top-left. */
export const LIGHT = { top: 0.2, left: 0, right: -0.16 };

export const KRAFT = "#c99a63";
export const EDGE = "rgba(84, 52, 20, 0.35)";
export const INK = "rgba(58, 34, 10, 0.72)";

/**
 * Draw flat 2D content onto a 3D plane. `o` is the plane's top-left corner,
 * `u` its rightward direction and `v` its downward direction (unit vectors).
 */
export function Decal({ o, u, v, children, ...rest }) {
  const [ox, oy] = P(...o);
  const [ux, uy] = V(...u);
  const [vx, vy] = V(...v);
  return (
    <g transform={`matrix(${ux} ${uy} ${vx} ${vy} ${ox} ${oy})`} {...rest}>
      {children}
    </g>
  );
}

/** Plane helpers for the three visible faces of a block a→b. */
export const faces = (a, b) => ({
  top: { o: [a[0], a[1], b[2]], u: [1, 0, 0], v: [0, 1, 0], w: b[0] - a[0], h: b[1] - a[1] },
  left: { o: [a[0], b[1], b[2]], u: [1, 0, 0], v: [0, 0, -1], w: b[0] - a[0], h: b[2] - a[2] },
  right: { o: [b[0], b[1], b[2]], u: [0, -1, 0], v: [0, 0, -1], w: b[1] - a[1], h: b[2] - a[2] },
});

/** Evenly spaced texture lines across a face (corrugated board grain). */
export function Grain({ w, h, step = 4.5, vertical = true, opacity = 0.08 }) {
  const lines = [];
  const len = vertical ? w : h;
  for (let s = step; s < len; s += step) {
    lines.push(
      vertical ? <line key={s} x1={s} y1={0} x2={s} y2={h} /> : <line key={s} x1={0} y1={s} x2={w} y2={s} />
    );
  }
  return (
    <g stroke={`rgba(70, 40, 12, ${opacity})`} strokeWidth="0.6">
      {lines}
    </g>
  );
}

/** A lit rectangular block from corner a to corner b. */
export function Block({ a, b, color = KRAFT, colors, grain = true, edge = EDGE, children }) {
  const [x0, y0, z0] = a;
  const [x1, y1, z1] = b;
  const c = colors || { top: shade(color, LIGHT.top), left: color, right: shade(color, LIGHT.right) };
  const f = faces(a, b);
  return (
    <g>
      <polygon points={pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} fill={c.top} stroke={edge} strokeWidth="0.6" strokeLinejoin="round" />
      <polygon points={pts([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])} fill={c.left} stroke={edge} strokeWidth="0.6" strokeLinejoin="round" />
      <polygon points={pts([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])} fill={c.right} stroke={edge} strokeWidth="0.6" strokeLinejoin="round" />
      {grain && (
        <>
          <Decal {...f.left}>
            <Grain w={f.left.w} h={f.left.h} />
          </Decal>
          <Decal {...f.right}>
            <Grain w={f.right.w} h={f.right.h} />
          </Decal>
        </>
      )}
      {children && children(f)}
    </g>
  );
}

/**
 * Frame for every illustration: same padding, same soft floor shadow,
 * and an `art-obj` group that lifts on card hover.
 */
export function Scene({ extent, footprint, children, label, shadowId }) {
  const [x0, x1, y0, y1, z0, z1] = extent;
  const corners = [];
  for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) corners.push(P(x, y, z));
  const [fx0, fx1, fy0, fy1] = footprint || [x0, x1, y0, y1];
  const [cx, cy] = P((fx0 + fx1) / 2, (fy0 + fy1) / 2, 0);
  const span = fx1 - fx0 + (fy1 - fy0);
  const rx = span * COS * 0.56;
  const ry = span * 0.25 * 1.05;
  const xs = corners.map((p) => p[0]).concat([cx - rx, cx + rx]);
  const ys = corners.map((p) => p[1]).concat([cy + ry + 4]);
  const pad = 14;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const w = Math.max(...xs) + pad - minX;
  const h = Math.max(...ys) + pad - minY;
  return (
    <svg className="art" viewBox={`${minX} ${minY} ${w} ${h}`} role="img" aria-label={label}>
      <defs>
        <radialGradient id={shadowId}>
          <stop offset="0%" stopColor="rgba(40, 26, 12, 0.32)" />
          <stop offset="60%" stopColor="rgba(40, 26, 12, 0.12)" />
          <stop offset="100%" stopColor="rgba(40, 26, 12, 0)" />
        </radialGradient>
      </defs>
      <ellipse className="art-shadow" cx={cx} cy={cy + 3} rx={rx} ry={ry} fill={`url(#${shadowId})`} />
      <g className="art-obj">{children}</g>
    </svg>
  );
}
