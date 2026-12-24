import React, { useId } from "react";
import logo from "../../smp.png";
import { Block, Decal, Grain, Scene, P, pts, shade, faces, KRAFT, EDGE, INK, LIGHT } from "./iso";

/* ------------------------------------------------------------------ */
/* shared print details                                                */
/* ------------------------------------------------------------------ */

const LOGO_RATIO = 91 / 110;

/** Brand mark printed on a face: logo, company name, location line. */
function BrandPrint({ w, h, size = 0.36, name = "SRI MARUTI PACKAGINGS", sub = "HYDERABAD · INDIA", color = INK }) {
  const lh = h * size;
  const lw = lh * LOGO_RATIO;
  return (
    <g>
      <image href={logo} x={(w - lw) / 2} y={h * 0.17} width={lw} height={lh} opacity="0.95" />
      <text x={w / 2} y={h * 0.17 + lh + h * 0.14} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize={h * 0.07} letterSpacing={h * 0.012} fill={color}>
        {name}
      </text>
      {sub && (
        <text x={w / 2} y={h * 0.17 + lh + h * 0.24} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="600" fontSize={h * 0.045} letterSpacing={h * 0.014} fill={color} opacity="0.75">
          {sub}
        </text>
      )}
    </g>
  );
}

/** Upward handling arrow with its tip at (x, y). */
const arrow = (x, y, s) =>
  `M${x} ${y}L${x + 0.5 * s} ${y + 0.5 * s}L${x + 0.2 * s} ${y + 0.5 * s}L${x + 0.2 * s} ${y + 1.1 * s}L${x - 0.2 * s} ${y + 1.1 * s}L${x - 0.2 * s} ${y + 0.5 * s}L${x - 0.5 * s} ${y + 0.5 * s}Z`;

/** Sine wave across a strip: the flute profile seen on a cut edge. */
const wave = (w, mid, amp, len = 5) => {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= w; x += 0.5) d += `L${x.toFixed(1)} ${(mid + amp * Math.sin((x / len) * Math.PI * 2)).toFixed(2)}`;
  return d;
};

/* ------------------------------------------------------------------ */
/* closed shipping box (RSC)                                           */
/* ------------------------------------------------------------------ */

function ShippingBox({ w, d, h, color, side }) {
  const tape = 6.5;
  return (
    <Block a={[0, 0, 0]} b={[w, d, h]} color={color}>
      {(f) => (
        <>
          {/* where the top flaps meet */}
          <polyline points={pts([0, d / 2, h], [w, d / 2, h])} stroke="rgba(84,52,20,0.5)" strokeWidth="0.8" />
          {/* packing tape over the seam and down the side */}
          <polygon points={pts([0, d / 2 - tape, h], [w, d / 2 - tape, h], [w, d / 2 + tape, h], [0, d / 2 + tape, h])} fill="rgba(150,98,46,0.42)" />
          <polygon points={pts([w, d / 2 - tape, h], [w, d / 2 + tape, h], [w, d / 2 + tape, h - 26], [w, d / 2 - tape, h - 26])} fill="rgba(110,68,28,0.42)" />
          <polyline points={pts([0, d / 2 - tape + 2, h], [w, d / 2 - tape + 2, h])} stroke="rgba(255,242,220,0.45)" strokeWidth="1.1" />
          {/* catch-light on the front edges */}
          <polyline points={pts([0, d, h], [w, d, h], [w, 0, h])} fill="none" stroke="rgba(255,238,210,0.55)" strokeWidth="0.9" />
          <Decal {...f.left}>
            <BrandPrint w={f.left.w} h={f.left.h} />
          </Decal>
          <Decal {...f.right}>{side(f.right.w, f.right.h)}</Decal>
        </>
      )}
    </Block>
  );
}

function Box3({ id, label }) {
  const [w, d, h] = [124, 86, 92];
  const side = (sw, sh) => (
    <g fill={INK}>
      <path d={arrow(sw / 2 - 9, sh * 0.42, 14)} />
      <path d={arrow(sw / 2 + 9, sh * 0.42, 14)} />
      <text x={sw / 2} y={sh * 0.78} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="5.6" letterSpacing="1">
        THIS SIDE UP
      </text>
      <text x={sw / 2} y={sh * 0.88} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="4.6" letterSpacing="1" opacity="0.7">
        3 PLY
      </text>
    </g>
  );
  return (
    <Scene extent={[0, w, 0, d, 0, h]} shadowId={id} label={label}>
      <ShippingBox w={w} d={d} h={h} color={KRAFT} side={side} />
    </Scene>
  );
}

function Box5({ id, label }) {
  const [w, d, h] = [132, 96, 112];
  const side = (sw, sh) => (
    <g>
      {/* hand-hold cut-out */}
      <rect x={sw / 2 - 16} y={sh * 0.12} width="32" height="10" rx="5" fill="#3b2611" opacity="0.85" />
      <rect x={sw / 2 - 16} y={sh * 0.12 + 7} width="32" height="3" rx="1.5" fill="rgba(255,230,195,0.25)" />
      <text x={sw / 2} y={sh * 0.56} textAnchor="middle" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="20" fill={INK}>
        5 PLY
      </text>
      <text x={sw / 2} y={sh * 0.68} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="5.4" letterSpacing="1.4" fill={INK} opacity="0.8">
        HEAVY DUTY · EXPORT
      </text>
      <g fill={INK} opacity="0.75">
        <path d={arrow(sw / 2 - 6, sh * 0.76, 9)} />
        <path d={arrow(sw / 2 + 6, sh * 0.76, 9)} />
      </g>
    </g>
  );
  return (
    <Scene extent={[0, w, 0, d, 0, h]} shadowId={id} label={label}>
      <ShippingBox w={w} d={d} h={h} color="#c08b52" side={side} />
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* open box body (trays, mailer base)                                  */
/* ------------------------------------------------------------------ */

function OpenBody({ w, d, h, t = 2.6, outer = KRAFT, inner = KRAFT, print }) {
  const top = shade(outer, LIGHT.top + 0.06);
  const ff = faces([0, 0, 0], [w, d, h]);
  return (
    <g strokeLinejoin="round">
      {/* interior, back to front */}
      <polygon points={pts([t, t, t], [w - t, t, t], [w - t, t, h], [t, t, h])} fill={shade(inner, -0.1)} stroke={EDGE} strokeWidth="0.5" />
      <polygon points={pts([t, t, t], [t, d - t, t], [t, d - t, h], [t, t, h])} fill={shade(inner, -0.2)} stroke={EDGE} strokeWidth="0.5" />
      <polygon points={pts([t, t, t], [w - t, t, t], [w - t, d - t, t], [t, d - t, t])} fill={shade(inner, -0.03)} stroke={EDGE} strokeWidth="0.5" />
      {/* soft shadow where the back walls meet the floor */}
      <polygon points={pts([t, t, t], [w - t, t, t], [w - t, t + 10, t], [t + 10, t + 10, t], [t + 10, d - t, t], [t, d - t, t])} fill="rgba(60,36,12,0.1)" />
      {/* outside walls */}
      <polygon points={pts([0, d, 0], [w, d, 0], [w, d, h], [0, d, h])} fill={outer} stroke={EDGE} strokeWidth="0.6" />
      <polygon points={pts([w, 0, 0], [w, d, 0], [w, d, h], [w, 0, h])} fill={shade(outer, LIGHT.right)} stroke={EDGE} strokeWidth="0.6" />
      <Decal {...ff.left}>
        <Grain w={ff.left.w} h={ff.left.h} />
        {print && print(ff.left.w, ff.left.h)}
      </Decal>
      <Decal {...ff.right}>
        <Grain w={ff.right.w} h={ff.right.h} />
      </Decal>
      {/* rim: the cut board edge */}
      <polygon points={pts([0, 0, h], [w, 0, h], [w, t, h], [0, t, h])} fill={top} />
      <polygon points={pts([0, 0, h], [t, 0, h], [t, d, h], [0, d, h])} fill={top} />
      <polygon points={pts([0, d - t, h], [w, d - t, h], [w, d, h], [0, d, h])} fill={top} />
      <polygon points={pts([w - t, 0, h], [w, 0, h], [w, d, h], [w - t, d, h])} fill={top} />
      <polyline points={pts([0, d, h], [w, d, h], [w, 0, h])} fill="none" stroke="rgba(255,238,210,0.6)" strokeWidth="0.8" />
    </g>
  );
}

function Tray({ id, label }) {
  const [w, d, h] = [138, 100, 30];
  return (
    <Scene extent={[0, w, 0, d, 0, h]} shadowId={id} label={label}>
      <OpenBody w={w} d={d} h={h} t={3} outer={KRAFT} inner="#cfa36d" />
    </Scene>
  );
}

function Mailer({ id, label }) {
  const [w, d, h, t] = [134, 96, 32, 2.6];
  const inner = "#f2eee7";
  const ang = (100 * Math.PI) / 180;
  const dy = Math.cos(ang) * d;
  const dz = Math.sin(ang) * d;
  return (
    <Scene extent={[0, w, dy, d, 0, h + dz]} footprint={[0, w, 0, d]} shadowId={id} label={label}>
      {/* lid, opened past upright, white print side facing us */}
      <polygon points={pts([0, 0, h], [w, 0, h], [w, dy, h + dz], [0, dy, h + dz])} fill={shade(inner, -0.04)} stroke={EDGE} strokeWidth="0.6" strokeLinejoin="round" />
      <Decal o={[0, dy, h + dz]} u={[1, 0, 0]} v={[0, -Math.cos(ang), -Math.sin(ang)]}>
        <BrandPrint w={w} h={d} size={0.3} sub="Thank you for choosing quality" color="rgba(29,67,224,0.85)" />
      </Decal>
      {/* kraft outer skin visible along the lid's edges */}
      <polyline points={pts([0, dy, h + dz], [w, dy, h + dz], [w, 0, h])} fill="none" stroke={shade(KRAFT, 0.05)} strokeWidth="2.6" strokeLinejoin="round" />
      <OpenBody w={w} d={d} h={h} t={t} outer={KRAFT} inner={inner} />
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* mono carton                                                         */
/* ------------------------------------------------------------------ */

function Carton({ id, label }) {
  const [w, d, h] = [56, 42, 92];
  const white = { top: "#fbfbfc", left: "#eceef3", right: "#d6dae3" };
  return (
    <Scene extent={[0, w, 0, d, 0, h]} shadowId={id} label={label}>
      <Block a={[0, 0, 0]} b={[w, d, h]} colors={white} grain={false} edge="rgba(60,70,95,0.28)">
        {(f) => (
          <>
            {/* tuck-in lid crease */}
            <polyline points={pts([0, d - 6, h], [w, d - 6, h])} stroke="rgba(60,70,95,0.28)" strokeWidth="0.7" />
            <Decal {...f.left}>
              <image href={logo} x={(f.left.w - 22 * LOGO_RATIO) / 2} y={f.left.h * 0.14} width={22 * LOGO_RATIO} height="22" />
              <rect x="0" y={f.left.h * 0.56} width={f.left.w} height={f.left.h * 0.13} fill="#1d43e0" />
              <text x={f.left.w / 2} y={f.left.h * 0.646} textAnchor="middle" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="4.1" letterSpacing="0.3" fill="#fff">
                SRI MARUTI
              </text>
              <text x={f.left.w / 2} y={f.left.h * 0.8} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="3.2" letterSpacing="0.5" fill="#4a5163">
                PREMIUM CARTON
              </text>
            </Decal>
            <Decal {...f.right}>
              <rect x="0" y={f.right.h * 0.56} width={f.right.w} height={f.right.h * 0.13} fill="#1636b8" />
              <g fill="#3a4152" opacity="0.8">
                {[0, 2, 3, 5, 8, 9, 11, 13, 14, 16, 18, 19].map((x) => (
                  <rect key={x} x={f.right.w / 2 - 10 + x} y={f.right.h * 0.78} width={x % 3 ? 0.8 : 1.4} height="9" />
                ))}
              </g>
            </Decal>
            <polyline points={pts([0, d, h], [w, d, h], [w, 0, h])} fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="0.9" />
          </>
        )}
      </Block>
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* corrugated sheets                                                   */
/* ------------------------------------------------------------------ */

function Sheets({ id, label, ply }) {
  const [w, d] = [150, 104];
  const t = ply === 3 ? 5.2 : 8.6;
  const n = ply === 3 ? 6 : 4;
  const jitter = [
    [0, 0],
    [2.2, -1.6],
    [-1.4, 2],
    [1.6, -0.8],
    [-2, 1.2],
    [1, 1.8],
  ];
  const colors = { top: shade(KRAFT, 0.2), left: shade(KRAFT, -0.04), right: shade(KRAFT, -0.2) };
  return (
    <Scene extent={[-3, w + 3, -3, d + 3, 0, n * t]} footprint={[0, w, 0, d]} shadowId={id} label={label}>
      {jitter.slice(0, n).map(([ox, oy], i) => {
        const a = [ox, oy, i * t];
        const b = [ox + w, oy + d, (i + 1) * t];
        return (
          <Block key={i} a={a} b={b} colors={colors} grain={false}>
            {(f) => (
              <>
                {/* flute profile on the long cut edge */}
                <Decal {...f.left}>
                  <g fill="none" stroke="rgba(92,56,20,0.6)" strokeWidth="0.55">
                    <line x1="0" y1="0.7" x2={f.left.w} y2="0.7" />
                    <line x1="0" y1={t - 0.7} x2={f.left.w} y2={t - 0.7} />
                    {ply === 3 ? (
                      <path d={wave(f.left.w, t / 2, t * 0.3)} />
                    ) : (
                      <>
                        <line x1="0" y1={t / 2} x2={f.left.w} y2={t / 2} />
                        <path d={wave(f.left.w, t * 0.27, t * 0.17, 4)} />
                        <path d={wave(f.left.w, t * 0.73, t * 0.17, 5.5)} />
                      </>
                    )}
                  </g>
                </Decal>
                <Decal {...f.right}>
                  <g stroke="rgba(92,56,20,0.45)" strokeWidth="0.5">
                    <line x1="0" y1="0.7" x2={f.right.w} y2="0.7" />
                    <line x1="0" y1={t - 0.7} x2={f.right.w} y2={t - 0.7} />
                    {ply === 5 && <line x1="0" y1={t / 2} x2={f.right.w} y2={t / 2} />}
                  </g>
                </Decal>
                {i === n - 1 && (
                  <Decal {...f.top}>
                    <Grain w={f.top.w} h={f.top.h} step={5} opacity={0.06} />
                  </Decal>
                )}
              </>
            )}
          </Block>
        );
      })}
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* partitions                                                          */
/* ------------------------------------------------------------------ */

function Partitions({ id, label }) {
  const [nx, ny, c, h, e] = [4, 3, 27, 44, 5];
  const W = nx * c;
  const D = ny * c;
  const face = shade(KRAFT, 0.06);
  const side = shade(KRAFT, -0.12);
  const xs = [-e, ...Array.from({ length: nx + 1 }, (_, i) => i * c), W + e];
  const ys = [-e, ...Array.from({ length: ny + 1 }, (_, j) => j * c), D + e];
  const segs = [];
  for (let j = 0; j <= ny; j++)
    for (let k = 0; k < xs.length - 1; k++) segs.push({ dir: "x", at: j * c, a: xs[k], b: xs[k + 1], key: (xs[k] + xs[k + 1]) / 2 + j * c });
  for (let i = 0; i <= nx; i++)
    for (let k = 0; k < ys.length - 1; k++) segs.push({ dir: "y", at: i * c, a: ys[k], b: ys[k + 1], key: i * c + (ys[k] + ys[k + 1]) / 2 });
  segs.sort((p, q) => p.key - q.key);
  return (
    <Scene extent={[-e, W + e, -e, D + e, 0, h]} shadowId={id} label={label}>
      {segs.map((s, i) =>
        s.dir === "x" ? (
          <g key={i}>
            <polygon points={pts([s.a, s.at, 0], [s.b, s.at, 0], [s.b, s.at, h], [s.a, s.at, h])} fill={face} stroke={EDGE} strokeWidth="0.45" />
            <polyline points={pts([s.a, s.at, h], [s.b, s.at, h])} stroke="rgba(255,236,205,0.75)" strokeWidth="1.3" />
          </g>
        ) : (
          <g key={i}>
            <polygon points={pts([s.at, s.a, 0], [s.at, s.b, 0], [s.at, s.b, h], [s.at, s.a, h])} fill={side} stroke={EDGE} strokeWidth="0.45" />
            <polyline points={pts([s.at, s.a, h], [s.at, s.b, h])} stroke="rgba(255,236,205,0.6)" strokeWidth="1.3" />
          </g>
        )
      )}
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* liner roll                                                          */
/* ------------------------------------------------------------------ */

function hull(points) {
  const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper = [];
  for (const q of p.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

function Roll({ id, label }) {
  const [r, L, T] = [42, 112, 62];
  const cz = r;
  const ring = (x, rr, n = 64) =>
    Array.from({ length: n }, (_, k) => {
      const t = (k / n) * Math.PI * 2;
      return P(x, rr * Math.cos(t), cz + rr * Math.sin(t));
    });
  const str = (list) => list.map((q) => q.map((v) => v.toFixed(2)).join(",")).join(" ");
  const body = hull([...ring(0, r), ...ring(L, r)]);
  const deg = Math.PI / 180;
  const g1 = P(L / 2, r * Math.cos(135 * deg), cz + r * Math.sin(135 * deg));
  const g2 = P(L / 2, r * Math.cos(-45 * deg), cz + r * Math.sin(-45 * deg));
  const gid = `${id}-body`;
  const flutes = [];
  for (let a = -38; a <= 128; a += 6.5) {
    const t = a * deg;
    flutes.push(<polyline key={a} points={pts([0, r * Math.cos(t), cz + r * Math.sin(t)], [L, r * Math.cos(t), cz + r * Math.sin(t)])} />);
  }
  const ridges = [];
  for (let y = 4; y < T; y += 3.2) ridges.push(<polyline key={y} points={pts([0, y, 0.01], [L, y, 0.01])} />);
  return (
    <Scene extent={[0, L, -r, T, 0, 2 * r]} footprint={[0, L, -r * 0.8, T]} shadowId={id} label={label}>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={g1[0]} y1={g1[1]} x2={g2[0]} y2={g2[1]}>
          <stop offset="0%" stopColor={shade(KRAFT, 0.26)} />
          <stop offset="55%" stopColor={KRAFT} />
          <stop offset="100%" stopColor={shade(KRAFT, -0.22)} />
        </linearGradient>
      </defs>
      {/* unrolled tail, fluted side up */}
      <polygon points={pts([0, 0, 0], [L, 0, 0], [L, T, 0], [0, T, 0])} fill={shade(KRAFT, 0.12)} stroke={EDGE} strokeWidth="0.5" />
      <g stroke="rgba(92,56,20,0.22)" strokeWidth="0.9">{ridges}</g>
      <polygon points={pts([0, T, 0], [L, T, 0], [L, T, -1.6], [0, T, -1.6])} fill={shade(KRAFT, -0.1)} />
      {/* the roll */}
      <polygon points={str(body)} fill={`url(#${gid})`} stroke={EDGE} strokeWidth="0.6" />
      <g stroke="rgba(92,56,20,0.16)" strokeWidth="0.8">{flutes}</g>
      {/* end face: wound layers and the core */}
      <polygon points={str(ring(L, r))} fill={shade(KRAFT, 0.14)} stroke={EDGE} strokeWidth="0.6" />
      <g fill="none" stroke="rgba(92,56,20,0.22)" strokeWidth="0.55">
        {[0.92, 0.84, 0.76, 0.68, 0.6, 0.52, 0.45, 0.39].map((k) => (
          <polygon key={k} points={str(ring(L, r * k))} />
        ))}
      </g>
      <polygon points={str(ring(L, r * 0.3))} fill="#8a6136" />
      <polygon points={str(ring(L, r * 0.22))} fill="#2c1c0d" />
    </Scene>
  );
}

/* ------------------------------------------------------------------ */

const ART = {
  box3: Box3,
  box5: Box5,
  mailer: Mailer,
  carton: Carton,
  sheet3: (p) => <Sheets {...p} ply={3} />,
  sheet5: (p) => <Sheets {...p} ply={5} />,
  tray: Tray,
  partition: Partitions,
  roll: Roll,
};

/** Illustrated product in the shared studio style. */
export default function ProductArt({ kind, label }) {
  const id = `art-${useId().replace(/:/g, "")}`;
  const Art = ART[kind];
  return Art ? <Art id={id} label={label} /> : null;
}
