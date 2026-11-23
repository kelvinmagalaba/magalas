// @ts-nocheck
// ─────────────────────────────────────────────────────────────
// Verbatim Loop Engine — "Comet Trail" (rf-motif-streak)
// Stack & Scatter: Images pop in along a moving point, springing
// up small and soft before dropping away.
// ─────────────────────────────────────────────────────────────

var clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function roundRect(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2));
  ctx.beginPath();
  if (r <= 0) ctx.rect(x, y, w, h);
  else if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

function mediaSize(m) {
  if (!m) return { w: 0, h: 0 };
  if (typeof m.videoWidth === "number" && m.videoWidth > 0)
    return { w: m.videoWidth, h: m.videoHeight };
  if (typeof m.naturalWidth === "number" && m.naturalWidth > 0)
    return { w: m.naturalWidth, h: m.naturalHeight };
  return { w: m.width || 0, h: m.height || 0 };
}

var aspectOf = (m) => {
  const s = mediaSize(m);
  return s.w > 0 && s.h > 0 ? s.w / s.h : 1;
};

function parseAspect(s, fallback = 1) {
  if (typeof s !== "string" || !s.includes(":")) return fallback;
  const [a, b] = s.split(":").map(Number);
  return a > 0 && b > 0 ? a / b : fallback;
}

var median = (arr) => {
  const v = arr.filter((x) => x > 0).sort((a, b) => a - b);
  if (!v.length) return null;
  const m = v.length >> 1;
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
};

var GRADIENT_PRESETS = {
  dusk: { angle: 135, stops: [[0, "#2b1055"], [1, "#7597de"]] },
  ember: { angle: 135, stops: [[0, "#f12711"], [1, "#f5af19"]] },
  slate: { angle: 135, stops: [[0, "#232526"], [1, "#414345"]] },
  grape: { angle: 135, stops: [[0, "#41295a"], [1, "#2f0743"]] },
  mint: {
    angle: 135,
    stops: [[0, "#0f2027"], [0.5, "#203a43"], [1, "#2c5364"]],
  },
  peach: { angle: 135, stops: [[0, "#ee9ca7"], [1, "#ffdde1"]] },
  halo: { angle: 0, radial: true, stops: [[0, "#3a3a5a"], [1, "#0d0d14"]] },
};

function paintGradient(ctx, w, h, g) {
  let grad;
  if (g.radial)
    grad = ctx.createRadialGradient(
      w / 2,
      h / 2,
      0,
      w / 2,
      h / 2,
      Math.hypot(w, h) / 2
    );
  else {
    const a = ((g.angle ?? 135) * Math.PI) / 180,
      half = (Math.abs(Math.cos(a)) * w + Math.abs(Math.sin(a)) * h) / 2;
    grad = ctx.createLinearGradient(
      w / 2 - Math.cos(a) * half,
      h / 2 - Math.sin(a) * half,
      w / 2 + Math.cos(a) * half,
      h / 2 + Math.sin(a) * half
    );
  }
  for (const s of g.stops)
    grad.addColorStop(
      Array.isArray(s) ? s[0] : s.at,
      Array.isArray(s) ? s[1] : s.color
    );
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function beginFrame(rc) {
  const { ctx, width: W, height: H, params: P } = rc;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.filter = "none";
  ctx.globalCompositeOperation = "source-over";
  try {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "low";
  } catch {}
  ctx.fillStyle = typeof P.background === "string" ? P.background : "#101014";
  ctx.fillRect(0, 0, W, H);
  const type = P.backgroundType || "color";
  if (type === "gradient") {
    let g = GRADIENT_PRESETS[P.backgroundGradient];
    if (P.backgroundGradient === "custom") {
      try {
        g = JSON.parse(P.backgroundGradientCustom);
      } catch {}
    }
    if (g && Array.isArray(g.stops) && g.stops.length >= 2)
      paintGradient(ctx, W, H, g);
  } else if ((type === "image" || type === "preset") && rc.background) {
    const { w, h } = mediaSize(rc.background);
    if (w > 0 && h > 0) {
      const s = Math.max(W / w, H / h);
      ctx.drawImage(
        rc.background,
        (W - w * s) / 2,
        (H - h * s) / 2,
        w * s,
        h * s
      );
    }
  }
  const px = Math.min(W, H) / 1080;
  return { W, H, px, cx: W / 2, cy: H / 2 };
}

var MEDIA_PARAMS = [
  {
    type: "select",
    id: "mediaFit",
    label: "Media",
    default: "natural",
    group: "media",
    options: [
      { value: "natural", label: "Natural (original ratio)" },
      { value: "crop", label: "Crop" },
    ],
  },
  {
    type: "select",
    id: "cropAspect",
    label: "Crop ratio",
    default: "1:1",
    group: "media",
    visibleIf: { id: "mediaFit", values: ["crop"] },
    options: [
      "1:1",
      "4:5",
      "3:4",
      "2:3",
      "9:16",
      "4:3",
      "3:2",
      "16:9",
      "21:9",
    ].map((v) => ({ value: v, label: v })),
  },
];

function defineTemplate({
  id,
  name,
  description,
  category,
  slotCount,
  slotRange,
  defaultDuration,
  params,
  render,
  bezier,
}) {
  const tplParams = [...params, ...MEDIA_PARAMS];
  if (bezier) {
    tplParams.push({
      type: "select",
      id: "easing",
      label: "Easing",
      default: "custom",
      group: "animation",
      options: [
        "custom",
        "smooth",
        "natural",
        "slowdown",
        "snappy",
        "accelerate",
        "linear",
      ].map((v) => ({ value: v, label: v })),
    });
    tplParams.push({
      type: "text",
      id: "easeBezier",
      label: "Custom curve",
      default: bezier,
      group: "animation",
      visibleIf: { id: "easing", values: ["custom"] },
    });
  }
  return {
    id,
    name,
    description,
    category,
    slotCount,
    slotRange,
    defaultDuration,
    params: tplParams,
    render,
  };
}

var TAU2 = Math.PI * 2;
var wrapIndex = (i, n) => (n <= 0 ? 0 : ((i % n) + n) % n);
var pick = (media, i) =>
  media.length ? media[wrapIndex(i, media.length)] ?? null : null;
var NARROWEST2 = 1080 / 1920;
var WIDEST2 = 2560 / 1080;

var medianAspect = (media) =>
  median(
    media.map((m) => {
      const { w, h } = mediaSize(m);
      return w > 0 && h > 0 ? w / h : 0;
    })
  );

function slotAspect(S, media, limited = false) {
  if (S.mediaFit !== "natural") return S.cropAspect;
  const med = medianAspect(media);
  if (med === null) return 1;
  if (limited && (med < NARROWEST2 || med > WIDEST2)) return 1;
  return med;
}

function slotBox(width, height, S, scale2, basis, media, limited = false) {
  const aspect = slotAspect(S, media, limited);
  let h = (basis === "short" ? Math.min(width, height) : height) * scale2;
  let w = h * aspect;
  const maxW = 0.92 * width;
  if (w > maxW) {
    w = maxW;
    h = w / aspect;
  }
  return { w, h };
}

function cornerPx(S, width, height, box) {
  const r = Math.max(
    0,
    Math.min(
      (Math.min(width, height) / 1080) * S.cornerRadius,
      box.w / 2,
      box.h / 2
    )
  );
  return Number.isFinite(r) ? r : 0;
}

function coverSource(img, aspect) {
  const { w, h } = mediaSize(img);
  const wide = w / h > aspect;
  const sw = wide ? h * aspect : w;
  const sh = wide ? h : w / aspect;
  return { x: (w - sw) / 2, y: (h - sh) / 2, w: sw, h: sh };
}

function paintPlaceholder(ctx, rect, radius, slot, alpha = 1) {
  if (alpha <= 4e-3 || rect.w <= 0 || rect.h <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius);
  ctx.clip();
  const light = 30 + ((11 * Math.max(0, Math.floor(slot))) % 30);
  ctx.fillStyle = `hsl(160, 18%, ${light}%)`;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.restore();
}

function drawCover2(
  ctx,
  img,
  rect,
  S,
  { radius = 0, alpha = 1, shadow = null, slot = 0, tiled = false } = {}
) {
  if (rect.w <= 0 || rect.h <= 0) return;
  if (!img) {
    paintPlaceholder(ctx, rect, radius, slot, alpha);
    return;
  }
  if (alpha <= 4e-3) return;
  let box = rect;
  if (S.mediaFit === "natural" && !tiled) {
    const a = aspectOf(img);
    let w = rect.w,
      h = rect.h;
    if (w / h > a) w = h * a;
    else h = w / a;
    box = { x: rect.x + (rect.w - w) / 2, y: rect.y + (rect.h - h) / 2, w, h };
  }
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (shadow) {
    ctx.save();
    ctx.shadowColor = shadow.color;
    ctx.shadowBlur = shadow.blur;
    ctx.shadowOffsetX = shadow.offsetX;
    ctx.shadowOffsetY = shadow.offsetY;
    ctx.fillStyle = "#000";
    roundRect(ctx, box.x, box.y, box.w, box.h, radius);
    ctx.fill();
    ctx.restore();
  }
  roundRect(ctx, box.x, box.y, box.w, box.h, radius);
  ctx.clip();
  const src = coverSource(img, box.w / box.h);
  ctx.drawImage(
    img,
    src.x,
    src.y,
    src.w,
    src.h,
    box.x,
    box.y,
    box.w,
    box.h
  );
  ctx.restore();
}

function pathPoint(kind, f) {
  const a = f * TAU2;
  if (kind === "circle") return { x: Math.cos(a), y: Math.sin(a) };
  if (kind === "figure-eight")
    return { x: Math.sin(a), y: Math.sin(2 * a) / 2 };
  return { x: Math.sin(3 * a), y: Math.sin(2 * a) };
}

function paintStreak(ctx, { t, width, height, S, media }) {
  const count = Math.max(1, media.length);
  const box = slotBox(width, height, S, S.scaleIntensity, "height", media);
  const halfW = (width / 2) * (S.pathWidth / 100);
  const halfH = (height / 2) * (S.pathHeight / 100);
  const drops = Math.ceil(Math.max(2, Math.round(S.frequency)) / count) * count;
  const life = Math.min(0.95, Math.max(0.05, S.visibleFor / 100));
  const alive = [];
  for (let i = 0; i < drops; i++) {
    const age = (((t - i / drops) % 1) + 1) % 1;
    if (age <= life) alive.push({ i, age, born: i / drops });
  }
  alive.sort((a, b) => b.age - a.age);
  const blurUnit = Math.min(width, height) / 1080;
  for (const { i, age, born } of alive) {
    const p = age / life;
    const grow = clamp01(p / 0.2);
    const fade = clamp01((1 - p) / 0.33);
    const alpha = grow * fade;
    if (alpha < 0.01) continue;
    const scale2 = 0.5 + 0.5 * grow * (0.5 + 0.5 * fade);
    const blur = S.blur * (1 - grow) + S.blur * (1 - fade);
    const pt = pathPoint(S.path, born);
    const w = box.w * scale2,
      h = box.h * scale2;
    ctx.save();
    if (blur > 0.1) ctx.filter = `blur(${blurUnit * blur}px)`;
    drawCover2(
      ctx,
      pick(media, i),
      {
        x: width / 2 + pt.x * halfW - w / 2,
        y: height / 2 + pt.y * halfH - h / 2,
        w,
        h,
      },
      S,
      {
        radius: cornerPx(S, width, height, { w, h }),
        alpha,
        slot: i,
      }
    );
    ctx.restore();
  }
}

function isValid(p, v) {
  switch (p.type) {
    case "number":
      return typeof v === "number" && Number.isFinite(v);
    case "toggle":
      return typeof v === "boolean";
    case "color":
      return typeof v === "string" && v !== "";
    case "select":
      return typeof v === "string" && p.options.some((o) => o.value === v);
    default:
      return v !== void 0;
  }
}

function resolveSettings(spec, input) {
  const S = {};
  for (const p of spec.params)
    S[p.id] = isValid(p, input[p.id]) ? input[p.id] : p.default;
  S.mediaFit =
    input.mediaFit === "crop" || input.mediaFit === "natural"
      ? input.mediaFit
      : spec.mediaFit;
  S.cropAspect = parseAspect(
    typeof input.cropAspect === "string" ? input.cropAspect : spec.cropAspect,
    parseAspect(spec.cropAspect, 1)
  );
  return S;
}

function makeMotifTemplate(spec) {
  const paint = PAINTERS[spec.key];
  const tpl = defineTemplate({
    id: `rf-motif-${spec.key}`,
    name: spec.name,
    description: spec.description,
    category: spec.category,
    slotCount: Math.min(spec.slotRange.max, Math.max(spec.slotRange.min, 8)),
    slotRange: spec.slotRange,
    defaultDuration: spec.defaultDuration,
    params: spec.params.map((p) => ({ ...p })),
    render(rc) {
      beginFrame(rc);
      const input = rc.params || {};
      const media = (rc.images || [])
        .filter(Boolean)
        .slice(0, spec.slotRange.max);
      const duration =
        typeof rc.duration === "number" && rc.duration > 0
          ? rc.duration
          : spec.defaultDuration;
      rc.ctx.save();
      paint(rc.ctx, {
        t: rc.t || 0,
        width: rc.width,
        height: rc.height,
        S: resolveSettings(spec, input),
        media,
        duration,
      });
      rc.ctx.restore();
    },
  });
  tpl.params = tpl.params.map((p) => {
    if (p.id === "mediaFit") return { ...p, default: spec.mediaFit };
    if (p.id === "cropAspect") return { ...p, default: spec.cropAspect };
    return p;
  });
  return tpl;
}

const SPEC = {
  key: "streak",
  name: "Comet Trail",
  description:
    "Images pop in along a moving point, springing up small and soft before dropping away.",
  category: "Stack & Scatter",
  defaultDuration: 12,
  slotRange: { min: 1, max: 24 },
  mediaFit: "crop",
  cropAspect: "4:5",
  params: [
    {
      type: "number",
      id: "scaleIntensity",
      label: "Media Scale",
      default: 0.32,
      min: 0.1,
      max: 0.4,
      step: 0.01,
      group: "appearance",
    },
    {
      type: "number",
      id: "cornerRadius",
      label: "Border Radius",
      default: 14,
      min: 0,
      max: 100,
      step: 1,
      unit: "px",
      group: "appearance",
    },
    {
      type: "number",
      id: "blur",
      label: "Blur",
      default: 10,
      min: 0,
      max: 30,
      step: 1,
      group: "appearance",
    },
    {
      type: "number",
      id: "frequency",
      label: "Frequency",
      default: 40,
      min: 4,
      max: 40,
      step: 1,
      group: "template",
    },
    {
      type: "number",
      id: "pathWidth",
      label: "Path Width",
      default: 80,
      min: 20,
      max: 110,
      step: 1,
      unit: "%",
      group: "template",
    },
    {
      type: "number",
      id: "pathHeight",
      label: "Path Height",
      default: 70,
      min: 20,
      max: 110,
      step: 1,
      unit: "%",
      group: "template",
    },
    {
      type: "select",
      id: "path",
      label: "Path",
      default: "wander",
      options: [
        { value: "wander", label: "Wander" },
        { value: "figure-eight", label: "Figure Eight" },
        { value: "circle", label: "Circle" },
      ],
      group: "template",
    },
    {
      type: "number",
      id: "visibleFor",
      label: "Visible For",
      default: 12,
      min: 5,
      max: 80,
      step: 1,
      unit: "%",
      group: "animation",
    },
  ],
};

var PAINTERS = { streak: paintStreak };

export const TEMPLATE = makeMotifTemplate(SPEC);
