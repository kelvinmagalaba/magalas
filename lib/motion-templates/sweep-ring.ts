// ── Shared helpers — src/lib/motion-templates/core.ts (verbatim maths & draw order)
/*
 * Legend:
 *   We  clamp01(x)
 *   Le  lerp(a, b, t)
 *   xe  remap v from [a,b] to [0,1], clamped
 *   Ci  cubic-bezier easing (Newton + bisection)
 *   H6  easing table
 *   w5  pick an easing by name (+ custom amount / bezier)
 *   H   numeric param (params, id, default)
 *   he  string param (params, id, default)
 *   Bm  boolean param (params, id, default)
 *   k5  u = min(w, h) / 100 — the '1%' unit every size uses
 *   Xa  rounded-rect path (ctx, x, y, w, h, r)
 *   Y6  object-fit: cover (+ zoom / pan)
 *   M5  card shadow (shadowOffsetX = 1e5 trick: shape drawn off-screen, only its shadow lands)
 *   Ds  draw media cover-fitted inside a rounded clip
 *   Re  draw one card (ctx, img, slot, rect, radius, { alpha, shadow, zoom, panX, panY }) — grey placeholder when img is missing
 *   et  '16:9' / 'auto' → number
 *   Ar  fit a rect to an aspect
 *   He  frame start: clear, paint background, set shadow, offset → { u, content, radius, ease, shadow }
 *   je  images[i % images.length]
 */

export type SweepMedia = HTMLImageElement | HTMLVideoElement;

export interface SweepRenderInput {
  ctx: CanvasRenderingContext2D;
  t: number;
  width: number;
  height: number;
  params: Record<string, unknown>;
  images: (SweepMedia | undefined | null)[];
  background: SweepMedia | null;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ShadowSpec {
  offX: number;
  offY: number;
  blur: number;
  spread: number;
  color: string;
  unit: number;
}

function We(t: number): number {
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

function Le(t: number, e: number, n: number): number {
  return t + (e - t) * n;
}

function xe(t: number, e: number, n: number): number {
  return n <= e ? (t >= n ? 1 : 0) : We((t - e) / (n - e));
}

const _5 = (t: number): number => t;

const Va = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const D6 = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

const Hm = (t: number): number =>
  1 + 3.2 * Math.pow(t - 1, 3) + 2.2 * Math.pow(t - 1, 2);

const P6 = (t: number): number => {
  const n = 2.5949095;
  return t < 0.5
    ? (Math.pow(2 * t, 2) * ((n + 1) * 2 * t - n)) / 2
    : (Math.pow(2 * t - 2, 2) * ((n + 1) * (t * 2 - 2) + n) + 2) / 2;
};

const L6 = (t: number): number =>
  t < 1 / 2.75
    ? 7.5625 * t * t
    : t < 2 / 2.75
      ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75
      : t < 2.5 / 2.75
        ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375
        : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;

const U6 = (t: number): number => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const e = (2 * Math.PI) / 3;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * e) + 1;
};

function Ci(
  t: number,
  e: number,
  n: number,
  a: number
): (y: number) => number {
  const r = 3 * t,
    o = 3 * (n - t) - r,
    c = 1 - r - o,
    d = 3 * e,
    h = 3 * (a - e) - d,
    f = 1 - d - h,
    p = (y: number) => ((c * y + o) * y + r) * y,
    m = (y: number) => ((f * y + h) * y + d) * y,
    b = (y: number) => (3 * c * y + 2 * o) * y + r;
  return (y: number) => {
    if (y <= 0) return 0;
    if (y >= 1) return 1;
    let _ = y;
    for (let E = 0; E < 6; E++) {
      const T = p(_) - y;
      if (Math.abs(T) < 1e-5) return m(_);
      const k = b(_);
      if (Math.abs(k) < 1e-6) break;
      _ -= T / k;
    }
    let x = 0,
      w = 1;
    for (_ = y; w - x > 1e-5; )
      p(_) < y ? (x = _) : (w = _), (_ = (x + w) / 2);
    return m(_);
  };
}

function I6(t: string): [number, number, number, number] | null {
  const e = t.split(",").map(Number);
  return e.length !== 4 || e.some(Number.isNaN)
    ? null
    : [
        Math.min(1, Math.max(0, e[0])),
        e[1],
        Math.min(1, Math.max(0, e[2])),
        e[3],
      ];
}

const H6: Record<string, (t: number) => number> = {
  linear: _5,
  smooth: Va,
  natural: Ci(0.4, 0, 0.2, 1),
  slowdown: Ci(0, 0, 0.35, 1),
  snappy: D6,
  accelerate: Ci(0.55, 0, 0.85, 0.3),
  overshoot: Hm,
  bounce: L6,
  elastic: U6,
  impulse: Ci(0.5, -0.6, 0.3, 1),
  swing: P6,
};

function w5(t: string, e = 60, n = ""): (v: number) => number {
  if (t === "custom") {
    const a = I6(n);
    if (a) return Ci(...a);
    const r = Math.max(-100, Math.min(100, e)) / 100;
    if (r === 0) return _5;
    const o = 1 + Math.abs(r) * 4;
    return r > 0 ? (c: number) => 1 - Math.pow(1 - c, o) : (c: number) => Math.pow(c, o);
  }
  return H6[t] ?? Va;
}

function H(t: Record<string, unknown>, e: string, n: number): number {
  const a = t[e];
  return typeof a == "number" ? a : n;
}

function he(t: Record<string, unknown>, e: string, n: string): string {
  const a = t[e];
  return typeof a == "string" ? a : n;
}

function Bm(t: Record<string, unknown>, e: string, n: boolean): boolean {
  const a = t[e];
  return typeof a == "boolean" ? a : n;
}

function k5(t: number, e: number): number {
  return Math.min(t, e) / 100;
}

function G6(t: number, e: number, n: number): Rect {
  const a = k5(t, e) * n;
  return { x: a, y: a, w: t - a * 2, h: e - a * 2 };
}

function Fm(t: SweepMedia): { w: number; h: number } {
  return "videoWidth" in t
    ? { w: t.videoWidth, h: t.videoHeight }
    : { w: t.naturalWidth || t.width, h: t.naturalHeight || t.height };
}

function Xa(
  t: CanvasRenderingContext2D,
  e: number,
  n: number,
  a: number,
  r: number,
  o: number
) {
  const c = Math.max(0, Math.min(o, a / 2, r / 2));
  t.beginPath();
  if (typeof t.roundRect == "function") {
    t.roundRect(e, n, a, r, c);
    return;
  }
  t.moveTo(e + c, n);
  t.arcTo(e + a, n, e + a, n + r, c);
  t.arcTo(e + a, n + r, e, n + r, c);
  t.arcTo(e, n + r, e, n, c);
  t.arcTo(e, n, e + a, n, c);
  t.closePath();
}

function Y6(
  t: number,
  e: number,
  n: number,
  a: number,
  r = 1,
  o = 0,
  c = 0
) {
  const d = Math.max(n / t, a / e) * Math.max(r, 1e-4),
    h = n / d,
    f = a / d,
    p = (t - h) / 2,
    m = (e - f) / 2;
  return {
    sx: p * (1 + Math.max(-1, Math.min(1, o))),
    sy: m * (1 + Math.max(-1, Math.min(1, c))),
    sw: h,
    sh: f,
  };
}

let jc: ShadowSpec | null = null;

function W6(t: ShadowSpec | null) {
  jc = t;
}

let T5 = !1;

function V6(t: boolean) {
  T5 = t;
}

function M5(
  t: CanvasRenderingContext2D,
  e: Rect,
  n: number,
  a: number,
  r: ShadowSpec
) {
  const o = r.unit > 0 ? a / r.unit : 1;
  t.save();
  t.shadowColor = r.color;
  t.shadowBlur = r.blur * o;
  let c = 0,
    d = 0,
    h = !1;
  const f = 1e5;
  try {
    const m = t.getTransform(),
      b = m.a * m.d - m.b * m.c;
    b && ((c = (-f * m.d) / b), (d = (f * m.b) / b), (h = !0));
  } catch {}
  t.shadowOffsetX = (h ? f : 0) + r.offX;
  t.shadowOffsetY = r.offY;
  const p = h ? r.spread : Math.min(r.spread, -1);
  Xa(
    t,
    e.x + c - p,
    e.y + d - p,
    Math.max(0, e.w + p * 2),
    Math.max(0, e.h + p * 2),
    Math.max(0, n + p)
  );
  t.fillStyle = "#000";
  t.fill();
  t.restore();
}

function qm(t: CanvasRenderingContext2D, e: Rect, n: number, a: number) {
  t.save();
  Xa(t, e.x, e.y, e.w, e.h, n);
  t.clip();
  const r = 30 + ((a * 11) % 30);
  t.fillStyle = `hsl(230, 6%, ${r}%)`;
  t.fillRect(e.x, e.y, e.w, e.h);
  t.restore();
}

function Ds(
  t: CanvasRenderingContext2D,
  e: SweepMedia | null | undefined,
  n: Rect,
  a: number,
  r: { alpha?: number; zoom?: number; panX?: number; panY?: number } = {}
) {
  if (n.w <= 0 || n.h <= 0) return;
  const o = r.alpha ?? 1;
  if (o <= 0) return;
  const c = e ? Fm(e) : null;
  if (!e || !c || c.w <= 0 || c.h <= 0) {
    t.save();
    t.globalAlpha *= o;
    qm(t, n, a, 0);
    t.restore();
    return;
  }
  const d = Y6(c.w, c.h, n.w, n.h, r.zoom, r.panX, r.panY);
  t.save();
  t.globalAlpha *= o;
  Xa(t, n.x, n.y, n.w, n.h, a);
  t.clip();
  t.drawImage(e, d.sx, d.sy, d.sw, d.sh, n.x, n.y, n.w, n.h);
  t.restore();
}

function Re(
  t: CanvasRenderingContext2D,
  e: SweepMedia | null | undefined,
  n: number,
  a: Rect,
  r: number,
  o: {
    alpha?: number;
    shadow?: number;
    zoom?: number;
    panX?: number;
    panY?: number;
  } = {}
) {
  if (a.w <= 0 || a.h <= 0) return;
  const c = o.alpha ?? 1;
  if (c <= 0) return;
  const d = e ? Fm(e) : null,
    h = !!(e && d && d.w > 0 && d.h > 0);
  if (T5 && h && d) {
    const f = d.w / d.h;
    let p = a.w,
      m = a.h;
    p / m > f ? (p = m * f) : (m = p / f);
    a = { x: a.x + (a.w - p) / 2, y: a.y + (a.h - m) / 2, w: p, h: m };
  }
  t.save();
  t.globalAlpha *= c;
  o.shadow && o.shadow > 0 && jc && M5(t, a, r, o.shadow, jc);
  h
    ? Ds(t, e, a, r, { zoom: o.zoom, panX: o.panX, panY: o.panY })
    : qm(t, a, r, n);
  t.restore();
}

const om = [
  {
    id: "dusk",
    label: "Dusk",
    angle: 135,
    stops: [
      { at: 0, color: "#2b1055" },
      { at: 1, color: "#7597de" },
    ],
  },
  {
    id: "ember",
    label: "Ember",
    angle: 135,
    stops: [
      { at: 0, color: "#f12711" },
      { at: 1, color: "#f5af19" },
    ],
  },
  {
    id: "mint",
    label: "Mint",
    angle: 135,
    stops: [
      { at: 0, color: "#0f2027" },
      { at: 0.5, color: "#203a43" },
      { at: 1, color: "#2c5364" },
    ],
  },
  {
    id: "grape",
    label: "Grape",
    angle: 135,
    stops: [
      { at: 0, color: "#41295a" },
      { at: 1, color: "#2f0743" },
    ],
  },
  {
    id: "peach",
    label: "Peach",
    angle: 135,
    stops: [
      { at: 0, color: "#ee9ca7" },
      { at: 1, color: "#ffdde1" },
    ],
  },
  {
    id: "slate",
    label: "Slate",
    angle: 135,
    stops: [
      { at: 0, color: "#232526" },
      { at: 1, color: "#414345" },
    ],
  },
  {
    id: "halo",
    label: "Halo",
    angle: 0,
    radial: !0,
    stops: [
      { at: 0, color: "#3a3a5a" },
      { at: 1, color: "#0d0d14" },
    ],
  },
];

function X6(t: string) {
  return om.find((e) => e.id === t);
}

const K6 = {
  radial: !1,
  angle: 135,
  stops: [
    { at: 0, color: "#2b1055" },
    { at: 1, color: "#7597de" },
  ],
};

function J6(t: string) {
  try {
    const e = JSON.parse(t);
    if (!e || !Array.isArray(e.stops) || e.stops.length < 2) return null;
    const n = e.stops
      .filter((a: unknown): a is { at?: unknown; color: string } =>
        Boolean(a && typeof (a as { color?: unknown }).color == "string")
      )
      .map((a: { at?: unknown; color: string }) => ({
        at: Math.min(1, Math.max(0, Number(a.at) || 0)),
        color: a.color,
      }));
    return n.length < 2
      ? null
      : {
          id: "custom",
          label: "Custom",
          angle: Number(e.angle) || 0,
          radial: !!e.radial,
          stops: n,
        };
  } catch {
    return null;
  }
}

function Z6(
  t: CanvasRenderingContext2D,
  e: number,
  n: number,
  a: {
    radial?: boolean;
    angle: number;
    stops: { at: number; color: string }[];
  }
) {
  let r;
  if (a.radial) {
    const o = Math.hypot(e, n) / 2;
    r = t.createRadialGradient(e / 2, n / 2, 0, e / 2, n / 2, o);
  } else {
    const o = (a.angle * Math.PI) / 180,
      c = e / 2,
      d = n / 2,
      h = (Math.abs(Math.cos(o)) * e + Math.abs(Math.sin(o)) * n) / 2,
      f = Math.cos(o) * h,
      p = Math.sin(o) * h;
    r = t.createLinearGradient(c - f, d - p, c + f, d + p);
  }
  for (const o of a.stops) r.addColorStop(o.at, o.color);
  t.fillStyle = r;
  t.fillRect(0, 0, e, n);
}

const R5 = [
  {
    type: "select",
    id: "backgroundType",
    label: "Background",
    default: "color",
    options: [
      { value: "color", label: "Colour" },
      { value: "gradient", label: "Gradient" },
      { value: "image", label: "Image" },
      { value: "preset", label: "Preset" },
    ],
  },
  {
    type: "color",
    id: "background",
    label: "Background",
    default: "#101014",
    alpha: !0,
  },
  {
    type: "select",
    id: "backgroundGradient",
    label: "Gradient",
    default: om[0].id,
    options: [
      ...om.map((t) => ({ value: t.id, label: t.label })),
      { value: "custom", label: "Custom" },
    ],
  },
  {
    type: "text",
    id: "backgroundGradientCustom",
    label: "Custom gradient",
    default: JSON.stringify(K6),
  },
  {
    type: "text",
    id: "backgroundImage",
    label: "Background image",
    default: "",
  },
  {
    type: "number",
    id: "padding",
    label: "Padding",
    default: 6,
    min: 0,
    max: 20,
    step: 0.5,
    unit: "%",
  },
  {
    type: "number",
    id: "cornerRadius",
    label: "Corner radius",
    default: 3,
    min: 0,
    max: 12,
    step: 0.5,
    unit: "%",
  },
  {
    type: "toggle",
    id: "shadowEnabled",
    label: "Shadow",
    default: !1,
    group: "Shadow",
  },
  {
    type: "number",
    id: "shadowX",
    label: "X",
    default: 0,
    min: -10,
    max: 10,
    step: 0.5,
    unit: "%",
    group: "Shadow",
  },
  {
    type: "number",
    id: "shadowY",
    label: "Y",
    default: 1,
    min: -10,
    max: 10,
    step: 0.5,
    unit: "%",
    group: "Shadow",
  },
  {
    type: "number",
    id: "shadowBlur",
    label: "Blur",
    default: 1.5,
    min: 0,
    max: 10,
    step: 0.25,
    unit: "%",
    group: "Shadow",
  },
  {
    type: "number",
    id: "shadowSpread",
    label: "Spread",
    default: -0.25,
    min: -3,
    max: 3,
    step: 0.25,
    unit: "%",
    group: "Shadow",
  },
  {
    type: "number",
    id: "shadowOpacity",
    label: "Opacity",
    default: 40,
    min: 0,
    max: 100,
    step: 5,
    unit: "%",
    group: "Shadow",
  },
  {
    type: "color",
    id: "shadowColor",
    label: "Color",
    default: "#000000",
    group: "Shadow",
  },
  {
    type: "select",
    id: "easing",
    label: "Easing",
    default: "smooth",
    options: [
      { value: "custom", label: "Custom" },
      { value: "smooth", label: "Smooth" },
      { value: "natural", label: "Natural" },
      { value: "slowdown", label: "Slow down" },
      { value: "snappy", label: "Snappy" },
      { value: "accelerate", label: "Accelerate" },
      { value: "elastic", label: "Elastic" },
      { value: "bounce", label: "Bounce" },
      { value: "overshoot", label: "Overshoot" },
      { value: "impulse", label: "Impulse" },
      { value: "swing", label: "Swing" },
      { value: "linear", label: "Linear" },
    ],
  },
  {
    type: "text",
    id: "easeBezier",
    label: "Custom curve",
    default: "0.50,0.00,0.50,1.00",
    visibleIf: { id: "easing", values: ["custom"] },
  },
];

function C5(t: string) {
  const e = [];
  for (const n of R5)
    n.id === "easing" && n.type === "select"
      ? e.push({ ...n, default: "custom" })
      : n.id === "easeBezier" &&
        n.type === "text" &&
        e.push({ ...n, default: t });
  return e;
}

const Q6 = [
  { value: "1:1", label: "1:1" },
  { value: "4:3", label: "4:3" },
  { value: "3:4", label: "3:4" },
  { value: "4:5", label: "4:5" },
  { value: "16:9", label: "16:9" },
  { value: "9:16", label: "9:16" },
];

const it = [{ value: "auto", label: "Auto" }, ...Q6];

const ez = 0.25;

const tz = 4;

function nz(t: SweepRenderInput): number {
  if (!t) return 1;
  for (const e of t.images) {
    if (!e) continue;
    const { w: n, h: a } = Fm(e);
    if (n > 0 && a > 0) return Math.min(Math.max(n / a, ez), tz);
  }
  return 1;
}

function et(t: string, e: SweepRenderInput): number {
  if (t === "auto") return nz(e);
  switch (t) {
    case "4:3":
      return 4 / 3;
    case "3:4":
      return 3 / 4;
    case "16:9":
      return 16 / 9;
    case "9:16":
      return 9 / 16;
    case "4:5":
      return 4 / 5;
    case "5:4":
      return 5 / 4;
    case "1:1":
    default:
      return 1;
  }
}

function Ar(t: Rect, e: number): Rect {
  let n = t.w,
    a = t.h;
  return (
    n / a > e ? (n = a * e) : (a = n / e),
    { x: t.x + (t.w - n) / 2, y: t.y + (t.h - a) / 2, w: n, h: a }
  );
}

function sz(t: string, e: number): string {
  const n = /^#?([0-9a-f]{6})$/i.exec(t.trim());
  if (!n) return `rgba(0,0,0,${e})`;
  const a = parseInt(n[1], 16);
  return `rgba(${(a >> 16) & 255},${(a >> 8) & 255},${a & 255},${e})`;
}

interface FrameState {
  u: number;
  content: Rect;
  radius: number;
  easeName: string;
  ease: (v: number) => number;
  shadow: number;
}

function He(t: SweepRenderInput): FrameState {
  const { ctx: e, width: n, height: a, params: r } = t;
  try {
    e.imageSmoothingEnabled = !0;
    e.imageSmoothingQuality = "high";
  } catch {}
  e.setTransform(1, 0, 0, 1, 0, 0);
  e.clearRect(0, 0, n, a);
  e.fillStyle = he(r, "background", "#101014");
  e.fillRect(0, 0, n, a);
  const o = he(r, "backgroundType", "color");
  if (o === "gradient") {
    const p = he(r, "backgroundGradient", ""),
      m = p === "custom" ? J6(he(r, "backgroundGradientCustom", "")) : X6(p);
    m && Z6(e, n, a, m);
  } else
    (o === "image" || o === "preset") &&
      t.background &&
      Ds(e, t.background, { x: 0, y: 0, w: n, h: a }, 0);
  const c = k5(n, a),
    d = Bm(r, "shadowEnabled", !1);
  W6(
    d
      ? {
          offX: c * H(r, "shadowX", 0),
          offY: c * H(r, "shadowY", 1),
          blur: c * H(r, "shadowBlur", 1.5),
          spread: c * H(r, "shadowSpread", -0.25),
          color: sz(
            he(r, "shadowColor", "#000000"),
            H(r, "shadowOpacity", 40) / 100
          ),
          unit: c,
        }
      : null
  );
  V6(he(r, "cardAspect", "") === "auto");
  const h = c * H(r, "offsetX", 0),
    f = c * H(r, "offsetY", 0);
  return (
    (h || f) && e.translate(h, f),
    {
      u: c,
      content: G6(n, a, H(r, "padding", 6)),
      radius: c * H(r, "cornerRadius", 3),
      easeName: he(r, "easing", "smooth"),
      ease: w5(
        he(r, "easing", "smooth"),
        H(r, "easeAmount", 60),
        he(r, "easeBezier", "")
      ),
      shadow: d ? c : 0,
    }
  );
}

function je(t: SweepRenderInput, e: number): SweepMedia | null {
  return t.images[e % t.images.length] ?? null;
}

// ── The template — src/lib/motion-templates/presets/02-multiscene/sweep-ring.ts

const cm = 20;

const ME = 30;

const RE = 10;

const CE = 30;

const OE = 10;

const $E = 25;

const zE = 3;

const jE = 37;

const um = 30;

const DE = 180;

const NE = 30;

const PE = 30;

const bw = Math.PI * 2;

const Qj = "0.88,0.14,0.12,0.86";

interface LayoutGeom {
  cx: number;
  cy: number;
  baseW: number;
  baseH: number;
  radius: number;
  shadow: number;
  cornerRadius: number;
  rowScale: number;
  ringScale: number;
  deckStep: number;
  pitch: number;
}

function eD(t: SweepRenderInput, e: FrameState): LayoutGeom {
  const n = et(he(t.params, "cardAspect", "16:9"), t),
    a = Ar(e.content, n),
    r = H(t.params, "rowCard", 60) / 100,
    o = H(t.params, "ringCard", 30) / 100;
  return {
    cx: a.x + a.w / 2,
    cy: a.y + a.h / 2,
    baseW: a.w,
    baseH: a.h,
    radius: e.u * H(t.params, "ringSize", 36),
    shadow: e.shadow,
    cornerRadius: e.radius,
    rowScale: r,
    ringScale: o,
    deckStep: H(t.params, "deckDepth", 5) / 100,
    pitch: a.w * r + e.u * H(t.params, "cardGap", 4),
  };
}

function LE(t: LayoutGeom, e: number, n: number, a: number): Rect {
  const r = t.baseW * a,
    o = t.baseH * a;
  return { x: t.cx + e - r / 2, y: t.cy + n - o / 2, w: r, h: o };
}

function tD(t: LayoutGeom, e: number): number {
  return Math.max(t.ringScale, t.rowScale - Math.max(0, e - 2) * t.deckStep);
}

function nD(
  t: SweepRenderInput,
  e: LayoutGeom,
  n: FrameState,
  a: number,
  r: number,
  o: number
) {
  const c = cm + ME,
    d = c + RE,
    h = d + CE,
    f = h + OE,
    p = f + o * $E,
    m = p + zE,
    b = m + jE,
    y = n.ease(xe(a, f, p)) * o,
    _ = n.ease(xe(a, m, b));
  for (let x = r - 1; x >= 0; x--) {
    const w = tD(e, x),
      E =
        a < c
          ? Le(1, w, n.ease(xe(a, cm, c)))
          : a < h
            ? Le(w, e.rowScale, n.ease(xe(a, d, h)))
            : Le(e.rowScale, e.ringScale, _),
      T = x - 1,
      k = n.ease(xe(a, d, h)),
      A = (T - y) * e.pitch * k * (1 - _);
    Re(t.ctx, je(t, x), x, LE(e, A, 0, E), e.cornerRadius * E, {
      shadow: e.shadow,
    });
  }
}

function sD(
  t: SweepRenderInput,
  e: LayoutGeom,
  n: FrameState,
  a: number,
  r: number
) {
  const o = um,
    c = o + DE,
    d = c + NE,
    h = n.ease(xe(a, 0, um)) - n.ease(xe(a, c, d)),
    f = n.ease(xe(a, o, c)),
    p = xe(a, d, d + PE);
  for (let m = r - 1; m >= 0; m--) {
    const b = bw * f - (m * bw) / r,
      y = Math.cos(b) * e.radius * h,
      _ = Math.sin(b) * e.radius * h,
      x = m === 0 ? Le(e.ringScale, 1, n.ease(p)) : e.ringScale;
    Re(t.ctx, je(t, m), m, LE(e, y, _, x), e.cornerRadius * x, {
      shadow: e.shadow,
    });
  }
}

const aD = {
  id: "sweep-ring",
  name: "Fan Sweep",
  description:
    "A pile sweeps out into a row, then curls into a slowly turning ring.",
  slotCount: 8,
  slotRange: { min: 3, max: 16 },
  defaultDuration: 17,
  params: [
    ...C5(Qj),
    {
      type: "number",
      id: "rowCard",
      label: "Row card size",
      default: 60,
      min: 20,
      max: 100,
      step: 1,
      unit: "%",
    },
    {
      type: "number",
      id: "cardGap",
      label: "Card gap",
      default: 4,
      min: 0,
      max: 12,
      step: 0.5,
      unit: "%",
    },
    {
      type: "number",
      id: "deckDepth",
      label: "Deck depth",
      default: 5,
      min: 0,
      max: 15,
      step: 1,
      unit: "%",
    },
    {
      type: "number",
      id: "ringCard",
      label: "Ring card size",
      default: 30,
      min: 10,
      max: 60,
      step: 1,
      unit: "%",
    },
    {
      type: "number",
      id: "ringSize",
      label: "Ring size",
      default: 36,
      min: 10,
      max: 60,
      step: 1,
      unit: "%",
    },
    {
      type: "select",
      id: "cardAspect",
      label: "Card ratio",
      default: "16:9",
      options: it,
    },
  ],
  render(t: SweepRenderInput) {
    const e = He(t),
      n = eD(t, e),
      a = Math.max(2, t.images.length),
      r = Math.max(1, a - 2),
      o = cm + ME + RE + CE + OE + r * $E + zE + jE,
      c = um + DE + NE + PE,
      d = We(t.t) * (o + c);
    d < o ? nD(t, n, e, d, a, r) : sD(t, n, e, d - o, a);
  },
};

export default aD;
