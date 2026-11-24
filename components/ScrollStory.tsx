"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const STORY_CARDS: {
  label: string;
  tag: string;
  href: string;
  img?: string;
  bg: string;
  fg: string;
  accent: string;
  kicker?: string;
}[] = [
  {
    label: "Distill",
    tag: "AI Scanner",
    href: "/websites/distill-ai-readability",
    bg: "#EEF0F2",
    fg: "#0F1115",
    accent: "#FF5A1F",
    kicker: "Built for people. Read by machines.",
  },
  {
    label: "Orvante",
    tag: "Agency",
    href: "/websites/orvante-agency",
    img: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7dc8b8f3-4ccb-4599-8ce4-7f7c7881bad9.webp",
    bg: "#DADADA",
    fg: "#111111",
    accent: "#000000",
  },
  {
    label: "Embers Foundry",
    tag: "Cinematic",
    href: "/websites/embers-foundry",
    img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061107_c3030a30-c49e-4b74-be3f-c8a0750c193b.png&w=720&q=85",
    bg: "#121110",
    fg: "#EDE3DA",
    accent: "#C5794B",
  },
  {
    label: "PERLÉ",
    tag: "Boutique",
    href: "/websites/perle-boutique-rail",
    img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261114_135549_9e069d90-0840-4913-b437-ab66267d0c68.png&w=720&q=85",
    bg: "#F2E1D8",
    fg: "#3A2620",
    accent: "#B88068",
  },
  {
    label: "Stride",
    tag: "3D Bar",
    href: "/websites/stride-protein-bar",
    bg: "#ab9ac4",
    fg: "#1c1a1f",
    accent: "#f0e8e0",
    kicker: "PLANT PROTEIN BAR",
  },
  {
    label: "HINA",
    tag: "Wardrobe",
    href: "/websites/hina-wardrobe",
    img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_121448_68442996-20c3-4f65-8f3d-56d2b6df8152.png&w=720&q=85",
    bg: "#ECE6EB",
    fg: "#32333F",
    accent: "#9D9FE4",
  },
  {
    label: "Noa Ellsworth",
    tag: "Sea Ring",
    href: "/websites/noa-sea-ring",
    img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261111_224417_17e8d78c-9384-4a50-93b4-92510f1957db.png&w=720&q=85",
    bg: "#0A0E11",
    fg: "#EEF4F6",
    accent: "#3AA8D0",
  },
  {
    label: "Vault",
    tag: "Security",
    href: "/websites/vault-password-hero",
    bg: "#ECEAE4",
    fg: "#192837",
    accent: "#7342E2",
    kicker: "Lock Down Your Passwords",
  },
  {
    label: "targo",
    tag: "Platform",
    href: "/websites/targo-hero",
    bg: "#F2F1F0",
    fg: "#2B3033",
    accent: "#15BCDF",
    kicker: "SCALING FOR BUSINESS",
  },
  {
    label: "SOLÈNE",
    tag: "Commerce",
    href: "/websites/solene-product-modal",
    bg: "#F7F4EE",
    fg: "#1C1917",
    accent: "#244035",
    kicker: "Key Benefits · Cart",
  },
  {
    label: "Reelmark",
    tag: "Video",
    href: "/websites/reelmark-hero",
    img: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b7ebb74a-8c8a-4f7e-8f80-55e2d74ecd05.webp",
    bg: "#F5F8EF",
    fg: "#101410",
    accent: "#08482D",
  },
  {
    label: "ostra · Noor",
    tag: "Editorial",
    href: "/websites/ostra-for-noor",
    img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214908_8a37af35-014e-49a3-9484-2ce21afdd77f.png&w=720&q=85",
    bg: "#E4DED3",
    fg: "#1B1815",
    accent: "#8A0B12",
  },
];

// 7 crisp 9x9 pixel icons for MAGALAS (k=#172923, b=#B9E769, w=#F5F4EF, s=#69766F)
const PIXEL_PALETTE: Record<string, string> = {
  k: "#172923",
  b: "#B9E769",
  w: "#F5F4EF",
  s: "#69766F",
};

const PIXEL_ICONS: string[][] = [
  // 0: Paper Plane
  [
    "........k",
    "......kkb",
    "....kkwkb",
    "..kkwwkb.",
    "kkwwwkbb.",
    "..kkkbb..",
    "....kb...",
    "....k....",
    ".........",
  ],
  // 1: Browser Window
  [
    "kkkkkkkkk",
    "kbwswswsk",
    "kkkkkkkkk",
    "kwwwwwwwk",
    "kwbbbbbwk",
    "kwbwwwbwk",
    "kwwwwwwwk",
    "kkkkkkkkk",
    ".........",
  ],
  // 2: Code Brackets
  [
    ".........",
    "..k...k..",
    ".kb...bk.",
    "kb..s..bk",
    ".kb.s.bk.",
    "..k.s.k..",
    "....s....",
    ".........",
    ".........",
  ],
  // 3: Mobile App
  [
    "..kkkkk..",
    ".kwwwwwk.",
    ".kwbbbwk.",
    ".kwbbbwk.",
    ".kwwwwwk.",
    ".kwwswwk.",
    ".kwwwwwk.",
    "..kkkkk..",
    ".........",
  ],
  // 4: Spark
  [
    "....k....",
    "....b....",
    "..k.b.k..",
    ".kbwbwbk.",
    "kbbbbbbbk",
    ".kbwbwbk.",
    "..k.b.k..",
    "....b....",
    "....k....",
  ],
  // 5: Layer Stack
  [
    "....k....",
    "..kkbkk..",
    ".kbbbbbk.",
    "kwwwwwwwk",
    ".ksssssk.",
    "..kbbbk..",
    ".kbbbbbk.",
    "ksssssssk",
    ".........",
  ],
  // 6: Connected Node / Globe
  [
    "...kkk...",
    ".kkbbbkk.",
    "kbbwswbbk",
    "kbwskswbk",
    "ksssksssk",
    "kbwskswbk",
    "kbbwswbbk",
    ".kkbbbkk.",
    "...kkk...",
  ],
];

const HEADLINE = "Ideas in Motion";
const HEADLINE_CHARS = HEADLINE.split("");

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const eInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const eBackOut = (t: number, s = 1.15) => {
  const c = t - 1;
  return 1 + (s + 1) * c * c * c + s * c * c;
};
const cubicBezier = (p1x: number, p1y: number, p2x: number, p2y: number) => {
  return (x: number) => {
    const t = clamp01(x);
    const inv = 1 - t;
    // Smooth approximation matching progression feel
    return (
      3 * inv * inv * t * p1y + 3 * inv * t * t * p2y + t * t * t
    );
  };
};
const eGlide = cubicBezier(0.25, 0.75, 0.2, 1);

function catmullRom(
  pts: [number, number, number][],
  t: number
): { x: number; y: number; angle: number } {
  if (t <= pts[0][0]) {
    const dx = pts[1][1] - pts[0][1];
    const dy = pts[1][2] - pts[0][2];
    return {
      x: pts[0][1],
      y: pts[0][2],
      angle: (Math.atan2(dy, dx) * 180) / Math.PI,
    };
  }
  if (t >= pts[pts.length - 1][0]) {
    const n = pts.length;
    const dx = pts[n - 1][1] - pts[n - 2][1];
    const dy = pts[n - 1][2] - pts[n - 2][2];
    return {
      x: pts[n - 1][1],
      y: pts[n - 1][2],
      angle: (Math.atan2(dy, dx) * 180) / Math.PI,
    };
  }
  let idx = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    if (t >= pts[i][0] && t <= pts[i + 1][0]) {
      idx = i;
      break;
    }
  }
  const p0 = pts[Math.max(0, idx - 1)];
  const p1 = pts[idx];
  const p2 = pts[idx + 1];
  const p3 = pts[Math.min(pts.length - 1, idx + 2)];
  const u = (t - p1[0]) / Math.max(0.0001, p2[0] - p1[0]);
  const u2 = u * u;
  const u3 = u2 * u;

  const interp = (a: number, b: number, c: number, d: number) =>
    0.5 *
    (2 * b +
      (-a + c) * u +
      (2 * a - 5 * b + 4 * c - d) * u2 +
      (-a + 3 * b - 3 * c + d) * u3);

  const deriv = (a: number, b: number, c: number, d: number) =>
    0.5 *
    ((-a + c) +
      2 * (2 * a - 5 * b + 4 * c - d) * u +
      3 * (-a + 3 * b - 3 * c + d) * u2);

  const x = interp(p0[1], p1[1], p2[1], p3[1]);
  const y = interp(p0[2], p1[2], p2[2], p3[2]);
  const dx = deriv(p0[1], p1[1], p2[1], p3[1]);
  const dy = deriv(p0[2], p1[2], p2[2], p3[2]);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

type Pose = [number, number, number, number, number]; // x, y, rot, scale, opacity

export default function ScrollStory() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);

  // Hero elements
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const planeRef = useRef<HTMLDivElement>(null);
  const heroMetaRef = useRef<HTMLDivElement>(null);

  // Stage elements
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const processRef = useRef<HTMLDivElement>(null);
  const processWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const processSubRef = useRef<HTMLParagraphElement>(null);
  const processBtnRef = useRef<HTMLAnchorElement>(null);

  // Studio sky panel elements
  const skyRef = useRef<HTMLDivElement>(null);
  const skyPlateRef = useRef<HTMLDivElement>(null);
  const camRef = useRef<HTMLDivElement>(null);
  const skyWordsTopRef = useRef<(HTMLSpanElement | null)[]>([]);
  const skyWordsBotRef = useRef<(HTMLSpanElement | null)[]>([]);
  const blackoutRef = useRef<HTMLDivElement>(null);

  // Manifesto elements
  const manTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const story = storyRef.current;
    const manifesto = manifestoRef.current;
    if (!wrap || !story || !manifesto) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let W = window.innerWidth;
    let H = window.innerHeight;
    let mobile = W < 820 && W < H * 1.1;
    let cw = 212;
    let hfs = 100;
    let ic = 62;
    let charWidths: number[] = HEADLINE_CHARS.map(() => 0);
    let morphDone = false;

    const measureAndScale = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      mobile = W < 820 && W < H * 1.1;
      const u = Math.min(W / 1440, H / 800);
      const n = mobile
        ? Math.min(1, W / 560)
        : Math.max(0.62, Math.min(1.25, W / 1440));
      hfs = mobile
        ? Math.min(W * 0.105, H * 0.082)
        : Math.min(W * 0.072, H * 0.132);
      ic = hfs * 0.62;
      const pfs = mobile
        ? Math.min(W * 0.082, 38)
        : Math.min(W * 0.034, H * 0.062);
      const sfs = mobile
        ? Math.min(W * 0.082, 40)
        : Math.min(W * 0.04, H * 0.074);
      const mfs = mobile
        ? Math.min(W * 0.095, H * 0.068)
        : Math.min(W * 0.048, H * 0.092);
      const camw = mobile
        ? Math.min(W * 0.68, H * 0.36)
        : Math.min(W * 0.28, H * 0.44);
      cw = mobile
        ? Math.min(W * 0.3, H * 0.2)
        : Math.min(W / 1440, H / 780) * 212;

      wrap.style.setProperty("--u", `${u}px`);
      wrap.style.setProperty("--n", `${n}px`);
      wrap.style.setProperty("--hfs", `${hfs}px`);
      wrap.style.setProperty("--ic", `${ic}px`);
      wrap.style.setProperty("--pfs", `${pfs}px`);
      wrap.style.setProperty("--sfs", `${sfs}px`);
      wrap.style.setProperty("--mfs", `${mfs}px`);
      wrap.style.setProperty("--camw", `${camw}px`);
      wrap.style.setProperty("--cw", `${cw}`);

      // Measure natural character widths using an offscreen probe
      const probe = document.createElement("span");
      probe.style.cssText = `position:fixed;left:-9999px;top:-9999px;font-family:var(--font-display);font-size:${hfs}px;font-weight:600;letter-spacing:-0.035em;line-height:1;white-space:pre;visibility:hidden;`;
      document.body.appendChild(probe);
      charWidths = HEADLINE_CHARS.map((ch) => {
        probe.textContent = ch;
        return Math.max(ch === " " ? hfs * 0.26 : 4, probe.getBoundingClientRect().width);
      });
      document.body.removeChild(probe);

      if (morphDone) {
        HEADLINE_CHARS.forEach((ch, idx) => {
          const el = charRefs.current[idx];
          if (el) {
            el.style.width = ch === " " ? `${hfs * 0.26}px` : "auto";
          }
        });
      }
    };

    measureAndScale();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureAndScale);
    }

    const stepAngle = (R: number) =>
      2 * Math.asin(Math.min(0.95, (1.05 * cw) / (2 * R)));

    const getFanPose = (i: number): Pose => {
      if (i > 5) return [W * 0.5, H * 1.4, 0, 1, 0];
      if (mobile) {
        const R = W * 1.35;
        const theta = (i - 2.5) * stepAngle(R);
        const cx = W * 0.5;
        const cy = H * 0.86 + R + cw * 0.2;
        return [
          cx + R * Math.sin(theta),
          cy - R * Math.cos(theta),
          (theta * 180) / Math.PI,
          1,
          1,
        ];
      }
      const R = (1250 * W) / 1440;
      const theta = (i - 2.5) * stepAngle(R);
      const cx = W * 0.55;
      const cy = H * 0.86 + R;
      return [
        cx + R * Math.sin(theta) - W * 0.02,
        cy - R * Math.cos(theta),
        (theta * 180) / Math.PI,
        1,
        1,
      ];
    };

    const getScatterPose = (i: number): Pose => {
      if (i > 5) return [W * 0.5, H * 1.4, 0, 1, 0];
      const desktopSpecs: [number, number, number][] = [
        [0.08, 0.46, -20],
        [0.2, 0.86, -12],
        [0.8, 0.84, 14],
        [0.38, 1.04, -8],
        [0.92, 0.42, 16],
        [0.62, 1.04, 9],
      ];
      const mobileSpecs: [number, number, number][] = [
        [0.06, 0.6, -20],
        [0.45, 0.66, 12],
        [0.94, 0.6, 16],
        [0.22, 0.93, -14],
        [0.72, 0.96, 9],
        [0.5, 1.3, 0],
      ];
      const spec = (mobile ? mobileSpecs : desktopSpecs)[i];
      let fy = spec[1];
      if (H < 500 && fy < 0.1) fy += 0.08;
      return [W * spec[0], H * fy, spec[2], 1, 1];
    };

    const getPilePose = (i: number): Pose => {
      const sign = i % 2 === 0 ? 1 : -1;
      const rot = sign * (4 + i * 1.3);
      return [
        W * 0.5 + ((i % 3) - 1) * cw * 0.08,
        H * 0.62 + (((i * 7) % 5) - 2) * cw * 0.04,
        rot,
        1,
        1,
      ];
    };

    const getWheelPose = (i: number, rotSlots: number): Pose => {
      const R = mobile ? W * 1.2 : (900 * W) / 1440;
      const cy = (mobile ? H * 0.76 : H * 0.82) + R;
      const cx = W * 0.5;
      const slot = (((i + rotSlots) % 12) + 12) % 12 - 5.5;
      const angleRad = slot * stepAngle(R);
      const angleDeg = (angleRad * 180) / Math.PI;
      const vis = Math.abs(angleDeg) < 62 ? 1 : 0;
      return [cx + R * Math.sin(angleRad), cy - R * Math.cos(angleRad), angleDeg, 1, vis];
    };

    // Displayed poses with per-card inertia
    const dispPoses: Pose[] = STORY_CARDS.map((_, i) => getFanPose(i));
    let skyDisp = 0;
    let processRevealed = false;
    let processStartT = 0;
    let skyWordsRevealed = false;
    let skyWordsStartT = 0;

    const manItems = Array.from(
      manTrackRef.current?.querySelectorAll<HTMLElement>("[data-man-item]") ?? []
    );
    const manRevealed = new Set<HTMLElement>();

    const applyReducedStatic = () => {
      HEADLINE_CHARS.forEach((ch, i) => {
        const el = charRefs.current[i];
        if (!el) return;
        el.style.width = ch === " " ? `${hfs * 0.26}px` : "auto";
        el.style.opacity = "1";
        el.style.clipPath = "none";
      });
      iconRefs.current.forEach((el) => {
        if (!el) return;
        el.style.width = "0px";
        el.style.marginRight = "0px";
        el.style.opacity = "0";
      });
      if (planeRef.current) planeRef.current.style.opacity = "0";
      if (heroMetaRef.current) {
        heroMetaRef.current.style.opacity = "1";
        heroMetaRef.current.style.transform = "none";
      }
      STORY_CARDS.forEach((_, i) => {
        const card = cardsRef.current[i];
        if (!card) return;
        const p = getFanPose(i);
        card.style.transform = `translate3d(${p[0]}px, ${p[1]}px, 0) rotate(${p[2]}deg) scale(${p[3]})`;
        card.style.opacity = String(p[4]);
      });
      if (processRef.current) processRef.current.style.opacity = "1";
      processWordRefs.current.forEach((w) => {
        if (!w) return;
        w.style.opacity = "1";
        w.style.transform = "none";
        w.style.filter = "none";
      });
      if (processSubRef.current) {
        processSubRef.current.style.opacity = "1";
        processSubRef.current.style.transform = "none";
      }
      if (processBtnRef.current) {
        processBtnRef.current.style.opacity = "1";
        processBtnRef.current.style.transform = "none";
      }
      if (skyRef.current) {
        skyRef.current.style.opacity = "1";
        skyRef.current.style.clipPath = "none";
      }
      skyWordsTopRef.current.concat(skyWordsBotRef.current).forEach((w) => {
        if (!w) return;
        w.style.opacity = "1";
        w.style.transform = "none";
        w.style.filter = "none";
      });
      manItems.forEach((item) => item.classList.add("is-revealed"));
    };

    if (reducedMq.matches) {
      applyReducedStatic();
      window.addEventListener("resize", () => {
        measureAndScale();
        applyReducedStatic();
      });
      return () => {
        document.body.classList.remove("dark-nav");
      };
    }

    // Plane flight control points (x%, y%) matching Tidewell's Catmull-Rom loop
    const startTime = performance.now();
    let lastFrameTime = startTime;
    let rafId = 0;

    // Rise stagger order for cards 0-5: 5, 2, 0, 1, 3, 4
    const riseOrder: Record<number, number> = {
      5: 0.45,
      2: 0.52,
      0: 0.55,
      1: 0.62,
      3: 0.72,
      4: 0.78,
    };

    const tick = (now: number) => {
      const t = (now - startTime) / 1000;
      const dt = Math.min(48, Math.max(1, now - lastFrameTime));
      lastFrameTime = now;

      const sy = window.scrollY;
      const storyRect = story.getBoundingClientRect();
      const storyTop = storyRect.top + sy;
      const storyMax = Math.max(1, story.offsetHeight - H);
      const p = clamp01((sy - storyTop) / storyMax);

      // ── 1. Hero Icon-to-Letter Morph & Paper Plane Flight ──────
      if (!morphDone) {
        const icon0 = iconRefs.current[0];
        const icon0Rect = icon0?.getBoundingClientRect();
        const landX = icon0Rect && icon0Rect.width > 0 ? (icon0Rect.left + icon0Rect.width * 0.5) / W * 100 : 28;
        const landY = icon0Rect && icon0Rect.height > 0 ? (icon0Rect.top + icon0Rect.height * 0.5) / H * 100 : 41;

        const flightPts: [number, number, number][] = [
          [0.25, -3, 73],
          [0.37, 4, 71],
          [0.52, 13, 65],
          [0.62, 22, 55],
          [0.72, 31, 44],
          [0.79, 32.5, 47.5],
          [0.85, 26, 48],
          [0.92, 21.5, 45],
          [0.99, 22.5, 51.5],
          [1.07, 27, 52],
          [1.15, landX, landY],
        ];

        const plane = planeRef.current;
        if (plane) {
          if (t < 0.25) {
            plane.style.opacity = "0";
          } else if (t <= 1.15) {
            const pt = catmullRom(flightPts, t);
            plane.style.opacity = "1";
            plane.style.transform = `translate3d(${(pt.x / 100) * W}px, ${(pt.y / 100) * H}px, 0) translate(-50%, -50%) rotate(${pt.angle + 18}deg)`;
          } else if (t <= 1.23) {
            const k = (t - 1.15) / 0.08;
            const pt = flightPts[flightPts.length - 1];
            plane.style.opacity = String(1 - k);
            plane.style.transform = `translate3d(${(pt[1] / 100) * W}px, ${(pt[2] / 100) * H}px, 0) translate(-50%, -50%) scale(${lerp(1, 0.6, k)})`;
          } else {
            plane.style.opacity = "0";
          }
        }

        // Morph step timing: t=1.65 onward, every 0.19s reveal 1 more character
        const stepDur = 0.19;
        const morphStart = 1.65;
        const elapsedMorph = Math.max(0, t - morphStart);
        const stepIdx = t < morphStart ? -1 : Math.floor(elapsedMorph / stepDur);
        const stepFrac = t < morphStart ? 0 : (elapsedMorph % stepDur) / stepDur;

        const charsShown = clamp01((stepIdx + 1) / HEADLINE_CHARS.length) * HEADLINE_CHARS.length;
        const revealedCount = Math.min(HEADLINE_CHARS.length, Math.max(0, stepIdx + 1));

        // Update characters
        HEADLINE_CHARS.forEach((_, idx) => {
          const el = charRefs.current[idx];
          if (!el) return;
          if (idx < stepIdx) {
            el.style.width = `${charWidths[idx]}px`;
            el.style.opacity = "1";
            el.style.clipPath = "inset(0 0% 0 0)";
          } else if (idx === stepIdx && stepIdx < HEADLINE_CHARS.length) {
            el.style.width = `${charWidths[idx]}px`;
            el.style.opacity = "1";
            const wipe = clamp01((stepFrac - 0.32) / 0.58);
            el.style.clipPath = `inset(0 ${((1 - wipe) * 100).toFixed(1)}% 0 0)`;
          } else {
            el.style.width = "0px";
            el.style.opacity = "0";
            el.style.clipPath = "inset(0 100% 0 0)";
          }
        });

        // Number of remaining icons formula: ceil(7 * lettersLeft / 13)
        const lettersLeft = Math.max(0, HEADLINE_CHARS.length - revealedCount);
        const targetIconsLeft =
          stepIdx < 0 ? 7 : Math.min(7, Math.ceil((7 * lettersLeft) / 13));
        const consumedIcons = 7 - targetIconsLeft;

        // Icons 0..6 pop-in and morph consumption
        for (let j = 0; j < 7; j++) {
          const iconEl = iconRefs.current[j];
          if (!iconEl) continue;

          if (j < consumedIcons - 1) {
            // Already gone
            iconEl.style.width = "0px";
            iconEl.style.marginRight = "0px";
            iconEl.style.opacity = "0";
          } else if (j === consumedIcons - 1 && stepIdx >= 0 && stepIdx < HEADLINE_CHARS.length) {
            // Squashing into a dark ink stroke
            const u = stepFrac;
            if (u < 0.45) {
              const k = u / 0.45;
              iconEl.style.width = `${ic}px`;
              iconEl.style.marginRight = `${0.2 * ic}px`;
              iconEl.style.opacity = "1";
              iconEl.style.filter = `brightness(${lerp(1, 0, k).toFixed(2)})`;
              iconEl.style.transform = `scaleX(${lerp(1, 1.25, k).toFixed(2)}) scaleY(${lerp(1, 0.16, k).toFixed(2)}) rotate(${lerp(0, -28, k).toFixed(1)}deg)`;
            } else {
              const k = (u - 0.45) / 0.55;
              iconEl.style.width = `${lerp(ic, 0, eGlide(k)).toFixed(1)}px`;
              iconEl.style.marginRight = `${lerp(0.2 * ic, 0, k).toFixed(1)}px`;
              iconEl.style.opacity = String(1 - k);
              iconEl.style.filter = "brightness(0)";
              iconEl.style.transform = `scaleX(1.25) scaleY(0.16) rotate(${lerp(-28, -90, k).toFixed(1)}deg)`;
            }
          } else {
            // Pop-in timing
            const popStart = j === 0 ? 1.15 : 1.18 + (0.03 + (j - 1) * 0.06);
            const gapBetweenLetterAndIcon =
              revealedCount > 0 && j === consumedIcons ? 1.6 * (0.2 * ic) : 0;
            iconEl.style.marginLeft = `${gapBetweenLetterAndIcon}px`;
            iconEl.style.marginRight = j === 6 ? "0px" : `${0.2 * ic}px`;

            if (t < popStart) {
              iconEl.style.width = `${ic}px`;
              iconEl.style.opacity = "0";
              iconEl.style.transform = "scale(0)";
            } else {
              const popP = clamp01((t - popStart) / 0.32);
              const sc = popP < 1 ? eBackOut(popP, 1.15) : 1;
              const op = clamp01((t - popStart) / 0.12);
              iconEl.style.width = `${ic}px`;
              iconEl.style.opacity = String(op);
              iconEl.style.filter = "none";
              iconEl.style.transform = `scale(${sc.toFixed(3)})`;
            }
          }
        }

        if (heroMetaRef.current) {
          const metaP = clamp01((t - 1.35) / 0.65);
          heroMetaRef.current.style.opacity = String(metaP);
          heroMetaRef.current.style.transform = `translate3d(0, ${(1 - eOutCubic(metaP)) * 18}px, 0)`;
        }

        if (stepIdx >= HEADLINE_CHARS.length) {
          morphDone = true;
          HEADLINE_CHARS.forEach((ch, idx) => {
            const el = charRefs.current[idx];
            if (el) {
              el.style.width = ch === " " ? `${hfs * 0.26}px` : "auto";
              el.style.opacity = "1";
              el.style.clipPath = "none";
            }
          });
          iconRefs.current.forEach((icEl) => {
            if (icEl) {
              icEl.style.width = "0px";
              icEl.style.marginRight = "0px";
              icEl.style.marginLeft = "0px";
              icEl.style.opacity = "0";
            }
          });
        }
      }

      // Fade hero headline before it reaches fixed nav
      if (headlineRef.current && heroRef.current) {
        const navH = 86 * parseFloat(getComputedStyle(wrap).getPropertyValue("--n") || "1");
        const topNow = H * 0.41 - sy;
        const fadeStart = navH + 1.9 * hfs;
        const fadeEnd = navH + 0.55 * hfs;
        const hOp = clamp01((topNow - fadeEnd) / Math.max(1, fadeStart - fadeEnd));
        headlineRef.current.style.opacity = String(hOp);
        if (heroMetaRef.current && t > 2.0) {
          heroMetaRef.current.style.opacity = String(hOp);
        }
      }

      // ── 2. Compute Target Card Poses Across Scroll Phases ──────
      const targetPoses: Pose[] = STORY_CARDS.map((_, i) => {
        const fan = getFanPose(i);

        // Initial card rise animation on load
        if (p < 0.004 && t < 1.7) {
          const st = riseOrder[i];
          if (st !== undefined) {
            if (t < st) return [fan[0], H + cw * 1.2, fan[2] + 8, 1, 0];
            const rp = clamp01((t - st) / 0.7);
            const e = eBackOut(rp, 1.15);
            return [
              fan[0],
              lerp(H + cw * 1.2, fan[1], e),
              lerp(fan[2] + 8, fan[2], e),
              1,
              clamp01(rp * 3),
            ];
          }
        }

        if (p <= 0.004) return fan;

        if (p <= 0.085) {
          const u = eInOut((p - 0.004) / 0.081);
          const sc = getScatterPose(i);
          return [
            lerp(fan[0], sc[0], u),
            lerp(fan[1], sc[1], u),
            lerp(fan[2], sc[2], u),
            lerp(fan[3], sc[3], u),
            lerp(fan[4], sc[4], u),
          ];
        }

        if (p < 0.21) return getScatterPose(i);

        if (p <= 0.31) {
          const u = eInOut((p - 0.21) / 0.1);
          const sc = getScatterPose(i);
          const pi = getPilePose(i);
          return [
            lerp(sc[0], pi[0], u),
            lerp(sc[1], pi[1], u),
            lerp(sc[2], pi[2], u),
            lerp(sc[3], pi[3], u),
            lerp(sc[4], pi[4], u),
          ];
        }

        if (p <= 0.41) {
          const u = eGlide((p - 0.31) / 0.1);
          const pi = getPilePose(i);
          const wh = getWheelPose(i, 0);
          return [
            lerp(pi[0], wh[0], u),
            lerp(pi[1], wh[1], u),
            lerp(pi[2], wh[2], u),
            lerp(pi[3], wh[3], u),
            lerp(pi[4], wh[4], u),
          ];
        }

        if (p <= 0.57) {
          const u = eInOut((p - 0.41) / 0.16);
          return getWheelPose(i, -3 * u);
        }

        return getWheelPose(i, -3);
      });

      // Apply per-card inertia (direct at p ≈ 0 so load rises cleanly)
      let cardsSettled = true;
      for (let i = 0; i < STORY_CARDS.length; i++) {
        const tgt = targetPoses[i];
        const cur = dispPoses[i];
        if (p < 0.004) {
          cur[0] = tgt[0];
          cur[1] = tgt[1];
          cur[2] = tgt[2];
          cur[3] = tgt[3];
          cur[4] = tgt[4];
        } else {
          const w = 0.055 + (i % 4) * 0.008;
          const k = 1 - Math.pow(1 - w, dt / 16.67);
          cur[0] += (tgt[0] - cur[0]) * k;
          cur[1] += (tgt[1] - cur[1]) * k;
          cur[2] += (tgt[2] - cur[2]) * k;
          cur[3] += (tgt[3] - cur[3]) * k;
          cur[4] += (tgt[4] - cur[4]) * k;
          if (
            Math.abs(tgt[0] - cur[0]) > 4 ||
            Math.abs(tgt[1] - cur[1]) > 4 ||
            Math.abs(tgt[2] - cur[2]) > 1.5
          ) {
            cardsSettled = false;
          }
        }
        const el = cardsRef.current[i];
        if (el) {
          el.style.transform = `translate3d(${cur[0].toFixed(1)}px, ${cur[1].toFixed(1)}px, 0) rotate(${cur[2].toFixed(2)}deg) scale(${cur[3].toFixed(3)})`;
          el.style.opacity = cur[4].toFixed(3);
          el.style.pointerEvents = cur[4] > 0.3 && p < 0.62 ? "auto" : "none";
        }
      }

      // ── 3. Process Headline Reveal (p: 0.05 -> 0.60) ───────────
      if (processRef.current) {
        if (p < 0.048) {
          processRef.current.style.opacity = "0";
          processRevealed = false;
          processWordRefs.current.forEach((w) => {
            if (!w) return;
            w.style.opacity = "0";
            w.style.transform = "translateY(0.35em)";
            w.style.filter = "blur(6px)";
          });
          if (processSubRef.current) processSubRef.current.style.opacity = "0";
          if (processBtnRef.current) processBtnRef.current.style.opacity = "0";
        } else {
          const fadeOut = p > 0.56 ? 1 - clamp01((p - 0.56) / 0.06) : 1;
          const fadeIn = clamp01((p - 0.05) / 0.025);
          processRef.current.style.opacity = String(Math.min(fadeIn, fadeOut));
          processRef.current.style.pointerEvents = p >= 0.06 && p <= 0.58 ? "auto" : "none";

          if (p > 0.075 && !processRevealed) {
            processRevealed = true;
            processStartT = now;
          }

          if (processRevealed) {
            const pt = (now - processStartT) / 1000;
            processWordRefs.current.forEach((w, idx) => {
              if (!w) return;
              const u = clamp01((pt - idx * 0.09) / 0.55);
              const e = eOutCubic(u);
              w.style.opacity = String(e);
              w.style.transform = `translateY(${((1 - e) * 0.35).toFixed(3)}em)`;
              w.style.filter = `blur(${((1 - e) * 6).toFixed(1)}px)`;
            });
            if (processSubRef.current) {
              const su = eOutCubic(clamp01((pt - 0.65) / 0.5));
              processSubRef.current.style.opacity = String(su);
              processSubRef.current.style.transform = `translateY(${((1 - su) * 8).toFixed(1)}px)`;
            }
            if (processBtnRef.current) {
              const bu = eOutCubic(clamp01((pt - 0.8) / 0.5));
              processBtnRef.current.style.opacity = String(bu);
              processBtnRef.current.style.transform = `translateY(${((1 - bu) * 8).toFixed(1)}px)`;
            }
          }
        }
      }

      // ── 4. Gated Growing Studio Window & Zoom to Dark (p >= 0.60) ──
      const skyAllowed = p >= 0.6 && (cardsSettled || p >= 0.65);
      const skyTarget = skyAllowed ? clamp01((p - 0.6) / 0.11) : 0;
      const skyK = 1 - Math.pow(1 - 0.24, dt / 16.67);
      skyDisp += (skyTarget - skyDisp) * skyK;

      if (skyRef.current) {
        if (skyDisp < 0.005) {
          skyRef.current.style.opacity = "0";
          skyRef.current.style.pointerEvents = "none";
          skyWordsRevealed = false;
        } else {
          skyRef.current.style.opacity = "1";
          skyRef.current.style.pointerEvents = "auto";
          const g = eInOut(skyDisp);

          // Centered rounded window growing to full bleed
          const startTop = mobile ? 36 : 28;
          const startBot = mobile ? 48 : 52;
          const startSide = mobile ? 29 : 41.5;
          const rad = lerp(16, 0, g);
          skyRef.current.style.clipPath = `inset(${(lerp(startTop, 0, g)).toFixed(2)}% ${(lerp(startSide, 0, g)).toFixed(2)}% ${(lerp(startBot, 0, g)).toFixed(2)}% ${(lerp(startSide, 0, g)).toFixed(2)}% round ${rad.toFixed(1)}px)`;

          if (skyPlateRef.current) {
            skyPlateRef.current.style.transform = `scale(${lerp(1.18, 1, g).toFixed(3)})`;
          }

          if (camRef.current) {
            const baseScale = lerp(0.5, 1, g);
            const yaw =
              p > 0.74
                ? lerp(-10, 10, clamp01((p - 0.74) / 0.14))
                : -10;
            const nVal = parseFloat(getComputedStyle(wrap).getPropertyValue("--n") || "1");
            const bob = p >= 0.74 && p < 0.9 ? Math.sin(t * 1.6) * 6 * nVal : 0;

            const zoomGate = clamp01((skyDisp - 0.9) / 0.1);
            const qRaw = clamp01((p - 0.88) / 0.09);
            const q = Math.pow(qRaw, 1.6) * zoomGate;
            const zoomScale = 1 + q * q * 16;

            camRef.current.style.transformOrigin = "50% 44%";
            camRef.current.style.transform = `translate(-50%, -50%) translate3d(0, ${bob.toFixed(1)}px, 0) perspective(900px) rotateY(${yaw.toFixed(2)}deg) scale(${(baseScale * zoomScale).toFixed(3)})`;

            if (blackoutRef.current) {
              const bo = clamp01((q - 0.42) / 0.43);
              blackoutRef.current.style.opacity = String(bo);
            }
          }

          // Sky corner words reveal
          if (skyDisp > 0.75 && !skyWordsRevealed) {
            skyWordsRevealed = true;
            skyWordsStartT = now;
          } else if (skyDisp < 0.5) {
            skyWordsRevealed = false;
            skyWordsTopRef.current.concat(skyWordsBotRef.current).forEach((w) => {
              if (!w) return;
              w.style.opacity = "0";
              w.style.transform = "translateY(0.3em)";
              w.style.filter = "blur(6px)";
            });
          }

          if (skyWordsRevealed) {
            const st = (now - skyWordsStartT) / 1000;
            skyWordsTopRef.current.forEach((w, idx) => {
              if (!w) return;
              const u = eOutCubic(clamp01((st - idx * 0.1) / 0.42));
              w.style.opacity = String(u);
              w.style.transform = `translateY(${((1 - u) * 0.3).toFixed(3)}em)`;
              w.style.filter = `blur(${((1 - u) * 6).toFixed(1)}px)`;
            });
            skyWordsBotRef.current.forEach((w, idx) => {
              if (!w) return;
              const u = eOutCubic(clamp01((st - (0.28 + idx * 0.1)) / 0.42));
              w.style.opacity = String(u);
              w.style.transform = `translateY(${((1 - u) * 0.3).toFixed(3)}em)`;
              w.style.filter = `blur(${((1 - u) * 6).toFixed(1)}px)`;
            });
          }
        }
      }

      // ── 5. Horizontal Scrolling Manifesto ──────────────────────
      const manRect = manifesto.getBoundingClientRect();
      const manTop = manRect.top + sy;
      const manMax = Math.max(1, manifesto.offsetHeight - H);
      const mp = clamp01((sy - manTop) / manMax);

      if (manTrackRef.current) {
        const trackW = manTrackRef.current.scrollWidth;
        const xStart = mobile ? W * 0.08 : W * 0.06;
        const xEnd = -(trackW - W * 0.88);
        const tx = lerp(xStart, Math.min(xStart, xEnd), mp);
        manTrackRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, -50%, 0)`;

        if (manRect.top < H * 0.85) {
          const triggerX = W * (mobile ? 0.92 : 0.86);
          manItems.forEach((item) => {
            if (manRevealed.has(item)) return;
            const r = item.getBoundingClientRect();
            if (r.left <= triggerX) {
              manRevealed.add(item);
              item.classList.add("is-revealed");
            }
          });
        }
      }

      // Dark nav activation over Act 3 dark studio window & Act 4 manifesto
      const inDark =
        (storyRect.bottom > 74 && (skyDisp > 0.62 || p > 0.9)) ||
        (manRect.top <= 74 && manRect.bottom > 74);
      document.body.classList.toggle("dark-nav", inDark);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", measureAndScale);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measureAndScale);
      document.body.classList.remove("dark-nav");
    };
  }, []);

  const renderPixelIcon = (rows: string[], idx: number) => (
    <span
      key={idx}
      ref={(el) => {
        iconRefs.current[idx] = el;
      }}
      className="tstory__picon"
      aria-hidden="true"
    >
      <svg viewBox="0 0 9 9" shapeRendering="crispEdges">
        {rows.map((row, r) =>
          row.split("").map((cell, c) => {
            const fill = PIXEL_PALETTE[cell];
            if (!fill) return null;
            return (
              <rect
                key={`${r}-${c}`}
                x={c}
                y={r}
                width="1.02"
                height="1.02"
                fill={fill}
              />
            );
          })
        )}
      </svg>
    </span>
  );

  const renderManChars = (text: string, muted = false) => (
    <span
      data-man-item=""
      className={`tman__word${muted ? " is-muted" : ""}`}
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="tman__ch"
          style={{ transitionDelay: `${i * 28}ms` }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );

  return (
    <div ref={wrapRef} className="tstory-wrap">
      {/* ══ ACT 1–3: 650VH PINNED SCROLL STORY ══════════════════ */}
      <section ref={storyRef} id="story" className="tstory">
        {/* Act 1: Light Hero (scrolls away 1:1 with page) */}
        <header ref={heroRef} className="tstory__hero">
          <div
            ref={headlineRef}
            className="tstory__headline"
            role="heading"
            aria-level={1}
            aria-label={HEADLINE}
          >
            <div className="tstory__group">
              <span className="tstory__chars">
                {HEADLINE_CHARS.map((ch, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      charRefs.current[i] = el;
                    }}
                    className={`tstory__char${ch === " " ? " is-space" : ""}`}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </span>
              <span className="tstory__icons">
                {PIXEL_ICONS.map((rows, i) => renderPixelIcon(rows, i))}
              </span>
            </div>

            <div ref={heroMetaRef} className="tstory__hero-meta">
              <p>Websites, software &amp; digital craft.</p>
              <div className="tstory__hero-ctas">
                <Link href="/contact?type=project" className="btn btn--primary btn--sm">
                  Start a Project →
                </Link>
                <Link href="/work" className="btn btn--outline btn--sm">
                  Explore Our Work
                </Link>
              </div>
            </div>
          </div>

          {/* Flying Paper Plane */}
          <div ref={planeRef} className="tstory__plane" aria-hidden="true">
            <svg viewBox="0 0 9 9" shapeRendering="crispEdges">
              {PIXEL_ICONS[0].map((row, r) =>
                row.split("").map((cell, c) => {
                  const fill = PIXEL_PALETTE[cell];
                  if (!fill) return null;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={c}
                      y={r}
                      width="1.02"
                      height="1.02"
                      fill={fill}
                    />
                  );
                })
              )}
            </svg>
          </div>
        </header>

        {/* Pinned Sticky Stage */}
        <div className="tstory__stage">
          {/* Act 2 Center Headline: "From concept [chip] to product / built through real process" */}
          <div ref={processRef} className="tstory__process">
            <h2 className="tstory__ptitle">
              <span className="tstory__pline">
                <span
                  ref={(el) => {
                    processWordRefs.current[0] = el;
                  }}
                  className="tstory__pword is-muted"
                >
                  From
                </span>
                <span
                  ref={(el) => {
                    processWordRefs.current[1] = el;
                  }}
                  className="tstory__pword"
                >
                  concept
                </span>
                <span
                  ref={(el) => {
                    processWordRefs.current[2] = el;
                  }}
                  className="tstory__pword tchip"
                  style={{
                    backgroundImage: `url("https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261111_224417_17e8d78c-9384-4a50-93b4-92510f1957db.png&w=400&q=85")`,
                  }}
                  aria-hidden="true"
                />
                <span
                  ref={(el) => {
                    processWordRefs.current[3] = el;
                  }}
                  className="tstory__pword is-muted"
                >
                  to
                </span>
                <span
                  ref={(el) => {
                    processWordRefs.current[4] = el;
                  }}
                  className="tstory__pword"
                >
                  product
                </span>
              </span>
              <span className="tstory__pline">
                <span
                  ref={(el) => {
                    processWordRefs.current[5] = el;
                  }}
                  className="tstory__pword"
                >
                  built
                </span>
                <span
                  ref={(el) => {
                    processWordRefs.current[6] = el;
                  }}
                  className="tstory__pword is-muted"
                >
                  through
                </span>
                <span
                  ref={(el) => {
                    processWordRefs.current[7] = el;
                  }}
                  className="tstory__pword"
                >
                  real
                </span>
                <span
                  ref={(el) => {
                    processWordRefs.current[8] = el;
                  }}
                  className="tstory__pword"
                >
                  process
                </span>
              </span>
            </h2>

            <p ref={processSubRef} className="tstory__psub">
              Concepts built into working products.
            </p>
            <Link
              ref={processBtnRef}
              href="/websites"
              className="tstory__pbtn"
            >
              Explore Websites →
            </Link>
          </div>

          {/* 12 Real MAGALAS Website Design Cards Layer */}
          <div className="tstory__cards">
            {STORY_CARDS.map((c, idx) => (
              <Link
                key={c.label}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                href={c.href}
                className="tstory__card"
                style={{
                  backgroundColor: c.bg,
                  backgroundImage: c.img ? `url(${c.img})` : undefined,
                  color: c.fg,
                }}
                aria-label={`${c.label} — ${c.tag}`}
              >
                {!c.img && (
                  <span
                    className="tstory__card-design"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      height: "100%",
                      padding: "14px 12px 34px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        fontSize: 9,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        opacity: 0.72,
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: c.accent,
                        }}
                      />
                      {c.tag}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        fontSize: 16,
                        lineHeight: 1.05,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {c.label}
                      {c.kicker && (
                        <span
                          style={{
                            display: "block",
                            marginTop: 6,
                            fontSize: 10,
                            fontWeight: 600,
                            color: c.accent,
                            letterSpacing: "0.02em",
                          }}
                        >
                          {c.kicker}
                        </span>
                      )}
                    </span>
                  </span>
                )}
                <span className="tstory__card-cap">{c.label}</span>
              </Link>
            ))}
          </div>

          {/* Act 3: Growing Studio Window & Zoom Centerpiece */}
          <div ref={skyRef} className="tstory__sky">
            <div
              ref={skyPlateRef}
              className="tstory__sky-plate"
              style={{ backgroundImage: `url("/images/hero/hero-studio.jpg")` }}
            />
            <div className="tstory__sky-veil" aria-hidden="true" />

            {/* Floating Interactive Flagship Preview */}
            <div ref={camRef} className="tstory__cam">
              <div className="tstory__cam-bezel">
                <div className="mega__dots">
                  <i />
                  <i />
                  <i />
                  <span>MAGALAS · JOYVITE PLATFORM</span>
                </div>
                <img
                  src="/images/projects/proj-joyvite.jpg"
                  alt="MAGALAS digital product preview"
                />
              </div>
            </div>

            <div className="tstory__sky-words tstory__sky-words--tl">
              {["Not", "just", "visuals"].map((w, i) => (
                <span
                  key={w}
                  ref={(el) => {
                    skyWordsTopRef.current[i] = el;
                  }}
                  className={i < 2 ? "is-muted" : ""}
                >
                  {w}
                </span>
              ))}
            </div>

            <div className="tstory__sky-words tstory__sky-words--br">
              {["Real", "products", "that", "run"].map((w, i) => (
                <span
                  key={w}
                  ref={(el) => {
                    skyWordsBotRef.current[i] = el;
                  }}
                  className={i === 0 || i === 2 ? "is-muted" : ""}
                >
                  {w}
                </span>
              ))}
            </div>
          </div>

          {/* Blackout into Manifesto */}
          <div ref={blackoutRef} className="tstory__blackout" aria-hidden="true" />
        </div>
      </section>

      {/* ══ ACT 4: HORIZONTAL SCROLLING MANIFESTO ═══════════════ */}
      <section ref={manifestoRef} id="manifesto" className="tmanifesto">
        <div className="tmanifesto__stage">
          <div ref={manTrackRef} className="tmanifesto__track">
            {/* 1. Intro Block with 3 small tilted stickers */}
            <div className="tman__intro">
              <span
                data-man-item=""
                className="tman__sticker tman__sticker--sm"
                style={
                  {
                    "--rot": "-6deg",
                    background: "#B9E769",
                    top: "-1.15em",
                    left: "0em",
                  } as React.CSSProperties
                }
              >
                digital agency
              </span>
              <span
                data-man-item=""
                className="tman__sticker tman__sticker--sm"
                style={
                  {
                    "--rot": "-4deg",
                    background: "#F5F4EF",
                    top: "-1.25em",
                    left: "4.6em",
                  } as React.CSSProperties
                }
              >
                dar es salaam
              </span>
              <span
                data-man-item=""
                className="tman__sticker tman__sticker--sm"
                style={
                  {
                    "--rot": "4deg",
                    background: "#CFE2B4",
                    bottom: "-1.15em",
                    left: "0.6em",
                  } as React.CSSProperties
                }
              >
                creative platform
              </span>

              <div className="tman__intro-row">
                {renderManChars("Designing", true)}
                {renderManChars("technology")}
              </div>
              <div className="tman__intro-row">
                {renderManChars("that")}
                {renderManChars("moves")}
                {renderManChars("businesses.", true)}
              </div>
            </div>

            {/* 2. Circular Image Trinket */}
            <span
              data-man-item=""
              className="tman__trinket"
              style={
                {
                  "--rot": "-10deg",
                  backgroundImage: `url("/images/websites/web-hotel.jpg")`,
                } as React.CSSProperties
              }
              aria-hidden="true"
            />

            {/* 3. Word */}
            {renderManChars("Crafting", true)}

            {/* 4. Vertical Sticker Stack */}
            <div className="tman__stack">
              <span
                data-man-item=""
                className="tman__sticker tman__sticker--lg tman__sticker--dot"
                style={
                  { "--rot": "-7deg", background: "#B9E769" } as React.CSSProperties
                }
              >
                websites
              </span>
              <span
                data-man-item=""
                className="tman__sticker tman__sticker--sm"
                style={
                  { "--rot": "5deg", background: "#F5F4EF" } as React.CSSProperties
                }
              >
                and systems
              </span>
            </div>

            {/* 5. Words */}
            {renderManChars("interactive", true)}
            {renderManChars("experiences.")}

            {/* 6. Sparkle + Trinket */}
            <span
              data-man-item=""
              className="tman__sparkle"
              style={{ "--rot": "0deg" } as React.CSSProperties}
              aria-hidden="true"
            >
              <svg viewBox="0 0 20 20" fill="#B9E769">
                <path d="M10 0c.8 5.6 3.6 8.6 10 10-6.4 1.4-9.2 4.4-10 10-.8-5.6-3.6-8.6-10-10 6.4-1.4 9.2-4.4 10-10z" />
              </svg>
            </span>

            <span
              data-man-item=""
              className="tman__trinket tman__trinket--sm"
              style={
                {
                  "--rot": "8deg",
                  backgroundImage: `url("/images/projects/proj-joyvite.jpg")`,
                } as React.CSSProperties
              }
              aria-hidden="true"
            />

            {/* 7. Words */}
            {renderManChars("MAGALAS")}
            {renderManChars("—", true)}
            {renderManChars("is", true)}
            {renderManChars("a", true)}

            {/* 8. Creative + Trinket + Technical */}
            <span
              data-man-item=""
              className="tman__sticker tman__sticker--lg"
              style={
                { "--rot": "-7deg", background: "#F5F4EF" } as React.CSSProperties
              }
            >
              creative
            </span>
            <span
              data-man-item=""
              className="tman__trinket"
              style={
                {
                  "--rot": "10deg",
                  backgroundImage: `url("/images/websites/web-3d.jpg")`,
                } as React.CSSProperties
              }
              aria-hidden="true"
            />
            <span
              data-man-item=""
              className="tman__sticker tman__sticker--lg"
              style={
                { "--rot": "3deg", background: "#B9E769" } as React.CSSProperties
              }
            >
              technical
            </span>

            {/* 9. Final Phrase */}
            {renderManChars("and", true)}
            {renderManChars("a", true)}
            <span
              data-man-item=""
              className="tman__sticker tman__sticker--lg"
              style={
                { "--rot": "-8deg", background: "#CFE2B4" } as React.CSSProperties
              }
            >
              human
            </span>
            {renderManChars("studio")}
            {renderManChars("that")}
            {renderManChars("brings")}
            {renderManChars("brands,")}
            {renderManChars("products,")}
            {renderManChars("and", true)}
            {renderManChars("ideas")}
            {renderManChars("to", true)}
            {renderManChars("life", true)}
            {renderManChars("through", true)}
            {renderManChars("art,")}
            {renderManChars("design,")}
            {renderManChars("and", true)}
            {renderManChars("technology.")}

            <div className="tman__spacer" aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
