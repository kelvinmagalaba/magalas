export interface AnimationPromptConfig {
  delay: number;
  duration: number;
  distance: number;
  stagger: number;
  easing: "ease-out" | "expo" | "smooth" | "spring";
  includeGsap: boolean;
  includeCss: boolean;
  mobileFirst: boolean;
  headline: string;
}

export interface TextAnimationToolItem {
  id: string;
  name: string;
  badge: string;
  summary: string;
  defaults: Omit<
    AnimationPromptConfig,
    "includeGsap" | "includeCss" | "mobileFirst" | "headline"
  >;
  easingCurve: string;
  keyframes: (distance: number) => Keyframe[];
}

export const EASING_CURVES: Record<AnimationPromptConfig["easing"], string> = {
  "ease-out": "cubic-bezier(0.22, 1, 0.36, 1)",
  expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  smooth: "cubic-bezier(0.2, 0.7, 0.2, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
};

export const TOOL_TEXT_ANIMATIONS: TextAnimationToolItem[] = [
  {
    id: "slide-left",
    name: "SlideFromLeft",
    badge: "Direction",
    summary: "Words glide cleanly horizontally from -distance to natural baseline.",
    defaults: { delay: 0.1, duration: 0.75, distance: 36, stagger: 0.06, easing: "expo" },
    easingCurve: EASING_CURVES.expo,
    keyframes: (d) => [
      { opacity: 0, transform: `translate3d(-${d}px, 0, 0)` },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
  },
  {
    id: "word-rise",
    name: "WordRise",
    badge: "Editorial",
    summary: "Masked vertical rise per word with crisp deceleration.",
    defaults: { delay: 0, duration: 0.85, distance: 42, stagger: 0.08, easing: "expo" },
    easingCurve: EASING_CURVES.expo,
    keyframes: (d) => [
      { opacity: 0, transform: `translate3d(0, ${d}px, 0)` },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
  },
  {
    id: "bounce-up",
    name: "BounceUp",
    badge: "Spring",
    summary: "Playful spring vertical lift for bold callout headlines.",
    defaults: { delay: 0.05, duration: 0.7, distance: 32, stagger: 0.05, easing: "spring" },
    easingCurve: EASING_CURVES.spring,
    keyframes: (d) => [
      { opacity: 0, transform: `translate3d(0, ${d}px, 0) scale(0.92)` },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
    ],
  },
  {
    id: "blur-reveal",
    name: "BlurReveal",
    badge: "Optical",
    summary: "Soft optical de-blur paired with subtle upward settle.",
    defaults: { delay: 0.1, duration: 0.9, distance: 20, stagger: 0.07, easing: "smooth" },
    easingCurve: EASING_CURVES.smooth,
    keyframes: (d) => [
      { opacity: 0, filter: "blur(10px)", transform: `translate3d(0, ${d}px, 0)` },
      { opacity: 1, filter: "blur(0px)", transform: "translate3d(0, 0, 0)" },
    ],
  },
  {
    id: "split-skew",
    name: "SkewUp",
    badge: "Kinetic",
    summary: "Angular skew unwinds sharply as each word locks onto grid.",
    defaults: { delay: 0, duration: 0.78, distance: 38, stagger: 0.06, easing: "expo" },
    easingCurve: EASING_CURVES.expo,
    keyframes: (d) => [
      { opacity: 0, transform: `translate3d(0, ${d}px, 0) skewY(6deg)` },
      { opacity: 1, transform: "translate3d(0, 0, 0) skewY(0deg)" },
    ],
  },
  {
    id: "flip-3d",
    name: "Flip3D",
    badge: "Depth",
    summary: "Perspective X-axis rotation unfolding from baseline.",
    defaults: { delay: 0.05, duration: 0.88, distance: 28, stagger: 0.07, easing: "ease-out" },
    easingCurve: EASING_CURVES["ease-out"],
    keyframes: (d) => [
      { opacity: 0, transform: `perspective(600px) translate3d(0, ${d}px, 0) rotateX(-52deg)` },
      { opacity: 1, transform: "perspective(600px) translate3d(0, 0, 0) rotateX(0deg)" },
    ],
  },
  {
    id: "scale-snap",
    name: "ScaleSnap",
    badge: "Punch",
    summary: "Tight zoom settle designed for stats and product launches.",
    defaults: { delay: 0, duration: 0.62, distance: 16, stagger: 0.05, easing: "spring" },
    easingCurve: EASING_CURVES.spring,
    keyframes: () => [
      { opacity: 0, transform: "scale(0.84)" },
      { opacity: 1, transform: "scale(1)" },
    ],
  },
  {
    id: "slide-right",
    name: "SlideFromRight",
    badge: "Direction",
    summary: "Counter-balanced horizontal entrance aligned to right rails.",
    defaults: { delay: 0.1, duration: 0.75, distance: 36, stagger: 0.06, easing: "expo" },
    easingCurve: EASING_CURVES.expo,
    keyframes: (d) => [
      { opacity: 0, transform: `translate3d(${d}px, 0, 0)` },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
  },
  {
    id: "typewriter-step",
    name: "Typewriter",
    badge: "Terminal",
    summary: "Crisp stepped reveal ideal for AI prompts and technical metrics.",
    defaults: { delay: 0, duration: 0.45, distance: 10, stagger: 0.04, easing: "ease-out" },
    easingCurve: EASING_CURVES["ease-out"],
    keyframes: () => [
      { opacity: 0, clipPath: "inset(0 100% 0 0)" },
      { opacity: 1, clipPath: "inset(0 0% 0 0)" },
    ],
  },
  {
    id: "stagger-drop",
    name: "DropIn",
    badge: "Editorial",
    summary: "Words drop into place from above like letterpress type.",
    defaults: { delay: 0.08, duration: 0.72, distance: 30, stagger: 0.055, easing: "expo" },
    easingCurve: EASING_CURVES.expo,
    keyframes: (d) => [
      { opacity: 0, transform: `translate3d(0, -${d}px, 0)` },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
  },
];

export function generateTextAnimationPrompt(
  item: TextAnimationToolItem,
  cfg: AnimationPromptConfig
): string {
  const curve = EASING_CURVES[cfg.easing];
  const lines = [
    `Build a "${item.name}" animated typography hero component (Created by MAGALAS):`,
    ``,
    `1. Headline Copy: "${cfg.headline}"`,
    `2. Split text cleanly into masked inline-block word wrappers (preserve screen-reader aria-label on heading).`,
    `3. Exact Motion Timing Parameters:`,
    `   - Animation Preset: ${item.name} (${item.summary})`,
    `   - Delay: ${cfg.delay.toFixed(2)}s`,
    `   - Duration: ${cfg.duration.toFixed(2)}s`,
    `   - Distance: ${cfg.distance}px`,
    `   - Per-Word Stagger: ${cfg.stagger.toFixed(2)}s`,
    `   - Easing Curve: ${curve}`,
  ];

  if (cfg.includeGsap) {
    lines.push(
      `4. GSAP / JS Pattern:`,
      `   gsap.fromTo(".word", { opacity: 0, y: ${cfg.distance} }, { opacity: 1, y: 0, duration: ${cfg.duration}, delay: ${cfg.delay}, stagger: ${cfg.stagger}, ease: "${cfg.easing}" });`
    );
  }
  if (cfg.includeCss) {
    lines.push(
      `5. Native WAAPI / CSS Fallback: Animate transform & opacity only on composite layers; include \`prefers-reduced-motion: reduce\` static fallback.`
    );
  }
  if (cfg.mobileFirst) {
    lines.push(
      `6. Mobile-First Responsive Scale: Scale display typography smoothly with clamp(2rem, 6vw, 4.75rem) and prevent horizontal overflow at 375px.`
    );
  }

  return lines.join("\n");
}

export interface OtherToolEntry {
  id: string;
  title: string;
  tag: string;
  desc: string;
  previewType:
    | "cursors"
    | "ascii"
    | "particles"
    | "dotwarp"
    | "shader"
    | "orbit"
    | "refract"
    | "liquid";
  prompt: string;
}

export const OTHER_TOOLS_CATALOG: OtherToolEntry[] = [
  {
    id: "custom-cursors",
    title: "Custom Cursors",
    tag: "Pointer Physics",
    desc: "Design a custom cursor — elastic ring trail or contextual badge — and copy it as a prompt.",
    previewType: "cursors",
    prompt:
      "Created by MAGALAS · Custom Cursor Studio Prompt: Build a smooth RAF-interpolated custom cursor overlay (lerp 0.14) with contextual badge pill labels via data-cursor attributes, hiding automatically on coarse touch devices and respecting prefers-reduced-motion.",
  },
  {
    id: "ascii-studio",
    title: "ASCII Studio",
    tag: "Luminance Grid",
    desc: "Turn headlines or brand surfaces into kinetic ASCII textures and copy as a prompt.",
    previewType: "ascii",
    prompt:
      "Created by MAGALAS · ASCII Studio Prompt: Render a 29-band quantized ASCII luminance shader canvas with subtle Forest Ink (#172923) base and Digital Lime (#B9E769) highlight glyph hotspots responding cleanly to pointer proximity at capped DPR <= 1.5.",
  },
  {
    id: "particle-forms",
    title: "Particle Forms",
    tag: "Interactive Canvas",
    desc: "Sculpt spatial dot clouds with pointer repulsion and clean exponential return.",
    previewType: "particles",
    prompt:
      "Created by MAGALAS · Particle Forms Prompt: Implement a 2D HTML5 Canvas interactive particle constellation using #F5F4EF Ivory points and #B9E769 Lime accents that smoothly displace within a 140px pointer radius and spring back with zero CPU thrash when offscreen.",
  },
  {
    id: "dot-grid-warp",
    title: "Dot Grid Warp",
    tag: "Surface Physics",
    desc: "Architectural 26px dot fabric that dimples naturally beneath mouse and touch.",
    previewType: "dotwarp",
    prompt:
      "Created by MAGALAS · Dot Grid Warp Prompt: Build a responsive 26px dot-grid warp canvas (Reach 150px, Push 26px, 1px #FFFFFF dots on #0d1713 surface) with automatic gentle idle orbit for touch screens and DPR capped at 2.",
  },
  {
    id: "shader-backgrounds",
    title: "Shader Backgrounds",
    tag: "GLSL / Canvas",
    desc: "Atmospheric procedural forest-green & lime tonal fields ready to copy.",
    previewType: "shader",
    prompt:
      "Created by MAGALAS · Procedural Surface Prompt: Build an atmospheric low-power WebGL2/Canvas backdrop mixing deep Forest Ink (#172923) and subtle #1E322B geometric grid geometry at 60fps with reduced-motion fallback.",
  },
  {
    id: "orbit-studio",
    title: "Orbit 3D Cards",
    tag: "Spatial Deck",
    desc: "Rotate and stack interactive UI cards along a continuous circular orbital arc.",
    previewType: "orbit",
    prompt:
      "Created by MAGALAS · Orbit 3D Cards Prompt: Implement a continuous Fan Sweep orbital card carousel using trigonometric step(R) = 2*asin(1.05*cw/(2R)) geometry, staggered frame inertia, and clean touch swipe support.",
  },
  {
    id: "refract-glass",
    title: "Refract Panels",
    tag: "UI Surface",
    desc: "Architectural hairline surface framing with live pointer border highlight.",
    previewType: "refract",
    prompt:
      "Created by MAGALAS · Refract Panels Prompt: Build crisp modular UI cards with 1px rgba(23,41,35,0.14) hairlines, pointer-tracking border illumination, and instant 44px mobile touch targets.",
  },
  {
    id: "liquid-motion",
    title: "Magnetic Controls",
    tag: "Micro-Interaction",
    desc: "Tactile capsule buttons with calibrated magnetic pull and instant focus clarity.",
    previewType: "liquid",
    prompt:
      "Created by MAGALAS · Magnetic Pill Button Prompt: Build accessible pill CTAs with subtle magnetic translation (±10px max on fine pointers), crisp 3px focus-visible outlines, and high contrast #172923 on #B9E769.",
  },
];
