"use client";

import { useEffect, useRef } from "react";

const CHARS = "/0#$%&@+=";
const GLYPH_COUNT = 9;
const BANDS = 29;
const CELL_SIZE = 22;
const CELL_ASPECT = 1;
const GLYPH_FILL = 0.86;
const THRESHOLD = 0.1;
const GLOW_GAMMA = 1.4;
const EXPOSURE = 1.1;
const GAMMA = 1.0;
const CONTRAST = 1.25;
const STABILITY = 0.5;
const FONT_FAMILY =
  'ui-monospace, "SF Mono", "DejaVu Sans Mono", Menlo, Consolas, monospace';

const VERT_SRC = `#version 300 es
precision highp float;
void main() {
  float x = float((gl_VertexID & 1) << 2) - 1.0;
  float y = float((gl_VertexID & 2) << 1) - 1.0;
  gl_Position = vec4(x, y, 0.0, 1.0);
}`;

const STATE_FRAG_SRC = `#version 300 es
precision highp float;
uniform sampler2D uSrc;
uniform sampler2D uPrev;
uniform vec2 uGrid;
uniform float uCellWidth;
uniform float uSeed;
out vec4 outState;
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 uv = (cell + 0.5) / uGrid;
  float L = max(0.0, log2(max(uCellWidth, 1.0)));
  vec3 raw = textureLod(uSrc, uv, L).rgb;
  vec3 c = clamp((raw - 0.5) * ${CONTRAST.toFixed(2)} + 0.5, 0.0, 1.0);
  float grey = dot(c, vec3(0.299, 0.587, 0.114));
  float lum = clamp(pow(grey, ${GAMMA.toFixed(1)}) * ${EXPOSURE.toFixed(2)}, 0.0, 1.0);
  float bandsM1 = ${(BANDS - 1).toFixed(1)};
  float stability = ${STABILITY.toFixed(2)};
  float response = 1.0 - 0.85 * stability;
  if (uSeed > 0.5) {
    float want = floor(lum * bandsM1) / bandsM1;
    outState = vec4(lum, want, raw.r, 1.0);
    return;
  }
  vec4 prev = texture(uPrev, uv);
  float ema = mix(prev.r, lum, response);
  float want = floor(ema * bandsM1) / bandsM1;
  float held = prev.g;
  held = abs(want - held) > (2.5 * stability / bandsM1) ? want : held;
  float accEma = mix(prev.b, raw.r, response);
  outState = vec4(ema, held, accEma, 1.0);
}`;

const RENDER_FRAG_SRC = `#version 300 es
precision highp float;
uniform sampler2D uState;
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform vec2 uCellSize;
out vec4 fragColor;
void main() {
  vec2 cell = floor(gl_FragCoord.xy / uCellSize);
  vec2 local = fract(gl_FragCoord.xy / uCellSize);
  vec4 st = texture(uState, (cell + 0.5) / uGrid);
  float ema = st.r;
  float held = st.g;
  float band = floor(held * ${(BANDS - 1).toFixed(1)} + 0.5);
  float glyph = mod(band, ${GLYPH_COUNT.toFixed(1)});
  float atlasInk = texture(uAtlas, vec2((glyph + local.x) / ${GLYPH_COUNT.toFixed(1)}, local.y)).r;
  float lit = ema < ${THRESHOLD.toFixed(2)} ? 0.0 : pow(ema, ${GLOW_GAMMA.toFixed(2)});
  vec3 inkColour = vec3(61.0 / 255.0, 1.0, 122.0 / 255.0) * lit;
  fragColor = vec4(inkColour * atlasInk, 1.0);
}`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function linkProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function buildGlyphAtlas(cellW: number, cellH: number): HTMLCanvasElement {
  const probeSize = 64;
  const probeCanvas = document.createElement("canvas");
  probeCanvas.width = probeSize * 2;
  probeCanvas.height = probeSize * 2;
  const pCtx = probeCanvas.getContext("2d");

  let maxH = 0;
  let maxW = 0;
  const inkBounds: {
    cx: number;
    cy: number;
    w: number;
    h: number;
  }[] = [];

  if (pCtx) {
    pCtx.font = `800 ${probeSize}px ${FONT_FAMILY}`;
    pCtx.textBaseline = "middle";
    pCtx.textAlign = "center";
    for (let i = 0; i < CHARS.length; i++) {
      pCtx.clearRect(0, 0, probeCanvas.width, probeCanvas.height);
      pCtx.fillStyle = "#ffffff";
      pCtx.fillText(CHARS[i], probeSize, probeSize);
      const data = pCtx.getImageData(0, 0, probeCanvas.width, probeCanvas.height).data;
      let minX = probeCanvas.width;
      let minY = probeCanvas.height;
      let gxMax = -1;
      let gyMax = -1;
      for (let y = 0; y < probeCanvas.height; y++) {
        for (let x = 0; x < probeCanvas.width; x++) {
          if (data[(y * probeCanvas.width + x) * 4 + 3] > 20) {
            if (x < minX) minX = x;
            if (x > gxMax) gxMax = x;
            if (y < minY) minY = y;
            if (y > gyMax) gyMax = y;
          }
        }
      }
      const w = gxMax >= minX ? gxMax - minX + 1 : probeSize * 0.55;
      const h = gyMax >= minY ? gyMax - minY + 1 : probeSize * 0.72;
      const cx = gxMax >= minX ? (minX + gxMax + 1) / 2 - probeSize : 0;
      const cy = gyMax >= minY ? (minY + gyMax + 1) / 2 - probeSize : 0;
      if (h > maxH) maxH = h;
      if (w > maxW) maxW = w;
      inkBounds.push({ cx, cy, w, h });
    }
  }

  const targetH = cellH * GLYPH_FILL;
  const targetMaxW = cellW * 0.9;
  const scaleByH = maxH > 0 ? targetH / maxH : 0.86;
  const scaleByW = maxW > 0 ? targetMaxW / maxW : scaleByH;
  const fittedPx = Math.max(4, probeSize * Math.min(scaleByH, scaleByW));
  const ratio = fittedPx / probeSize;

  const atlas = document.createElement("canvas");
  atlas.width = cellW * GLYPH_COUNT;
  atlas.height = cellH;
  const aCtx = atlas.getContext("2d");
  if (aCtx) {
    aCtx.fillStyle = "#000000";
    aCtx.fillRect(0, 0, atlas.width, atlas.height);
    aCtx.fillStyle = "#ffffff";
    aCtx.font = `800 ${fittedPx.toFixed(2)}px ${FONT_FAMILY}`;
    aCtx.textBaseline = "middle";
    aCtx.textAlign = "center";
    for (let i = 0; i < CHARS.length; i++) {
      const b = inkBounds[i] ?? { cx: 0, cy: 0 };
      const cellCenterX = i * cellW + cellW / 2 - b.cx * ratio;
      const cellCenterY = cellH / 2 - b.cy * ratio;
      aCtx.fillText(CHARS[i], cellCenterX, cellCenterY);
    }
  }
  return atlas;
}

function draw2DFallback(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  backingW: number,
  backingH: number
) {
  canvas.width = backingW;
  canvas.height = backingH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const refScale = Math.min(backingW, backingH) / 1080;
  const cellW = Math.max(Math.round(CELL_SIZE * refScale), 4);
  const cellH = Math.max(Math.round(cellW * CELL_ASPECT), 4);
  const gridW = Math.max(1, Math.floor(backingW / cellW));
  const gridH = Math.max(1, Math.floor(backingH / cellH));

  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = gridW;
  srcCanvas.height = gridH;
  const sCtx = srcCanvas.getContext("2d");
  if (!sCtx) return;
  sCtx.fillStyle = "#000000";
  sCtx.fillRect(0, 0, gridW, gridH);
  const scale = Math.max(gridW / img.naturalWidth, gridH / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  sCtx.drawImage(img, (gridW - dw) / 2, (gridH - dh) / 2, dw, dh);
  const px = sCtx.getImageData(0, 0, gridW, gridH).data;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, backingW, backingH);
  const fontPx = Math.max(4, cellH * GLYPH_FILL);
  ctx.font = `800 ${fontPx.toFixed(1)}px ${FONT_FAMILY}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let j = 0; j < gridH; j++) {
    for (let i = 0; i < gridW; i++) {
      const idx = (j * gridW + i) * 4;
      const r = Math.min(1, Math.max(0, (px[idx] / 255 - 0.5) * CONTRAST + 0.5));
      const g = Math.min(1, Math.max(0, (px[idx + 1] / 255 - 0.5) * CONTRAST + 0.5));
      const b = Math.min(1, Math.max(0, (px[idx + 2] / 255 - 0.5) * CONTRAST + 0.5));
      const grey = 0.299 * r + 0.587 * g + 0.114 * b;
      const tone = Math.min(1, Math.max(0, grey * EXPOSURE));
      const lit = tone < THRESHOLD ? 0 : Math.pow(tone, GLOW_GAMMA);
      if (lit <= 0) continue;
      const band = Math.floor(tone * (BANDS - 1));
      const glyph = CHARS[band % GLYPH_COUNT];
      ctx.fillStyle = `rgba(61, 255, 122, ${lit.toFixed(3)})`;
      ctx.fillText(glyph, i * cellW + cellW / 2, j * cellH + cellH / 2);
    }
  }
}

export default function GlowAsciiPortrait() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    let disposed = false;
    let rafId = 0;

    const img = new Image();
    img.decoding = "async";

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      const renderFallback = () => {
        if (disposed || !img.complete || img.naturalWidth <= 0) return;
        const dpr = window.devicePixelRatio || 1;
        const boxW = Math.max(1, box.clientWidth) * dpr;
        const boxH = Math.max(1, box.clientHeight) * dpr;
        const srcAsp = img.naturalWidth / img.naturalHeight;
        let fitW = boxW;
        let fitH = fitW / srcAsp;
        if (fitH > boxH) {
          fitH = boxH;
          fitW = fitH * srcAsp;
        }
        const longEdge = Math.min(
          2048,
          Math.max(1100, Math.round(Math.max(fitW, fitH) / 64) * 64)
        );
        const bw = srcAsp >= 1 ? longEdge : Math.round(longEdge * srcAsp);
        const bh = srcAsp >= 1 ? Math.round(longEdge / srcAsp) : longEdge;
        draw2DFallback(canvas, img, bw, bh);
      };
      const ro = new ResizeObserver(renderFallback);
      ro.observe(box);
      img.onload = renderFallback;
      img.src = "/images/thoughtful-office-call-portrait.png";
      return () => {
        disposed = true;
        ro.disconnect();
      };
    }

    gl.getExtension("EXT_color_buffer_float");
    const stateProg = linkProgram(gl, VERT_SRC, STATE_FRAG_SRC);
    const renderProg = linkProgram(gl, VERT_SRC, RENDER_FRAG_SRC);
    const vao = gl.createVertexArray();
    if (!stateProg || !renderProg || !vao) return;

    const srcCanvas = document.createElement("canvas");
    const srcCtx = srcCanvas.getContext("2d");

    const srcTex = gl.createTexture();
    const atlasTex = gl.createTexture();
    const pingTex = [gl.createTexture(), gl.createTexture()];
    const fbos = [gl.createFramebuffer(), gl.createFramebuffer()];

    let backingW = 1152;
    let backingH = 1122;
    let cellW = 16;
    let cellH = 16;
    let gridW = 72;
    let gridH = 70;
    let seedPending = true;
    let pingIdx = 0;

    const setupTexturesAndBuffers = () => {
      if (disposed || !img.complete || img.naturalWidth <= 0) return;

      const dpr = window.devicePixelRatio || 1;
      const boxW = Math.max(1, box.clientWidth) * dpr;
      const boxH = Math.max(1, box.clientHeight) * dpr;
      const srcAsp = img.naturalWidth / img.naturalHeight;

      let fitW = boxW;
      let fitH = fitW / srcAsp;
      if (fitH > boxH) {
        fitH = boxH;
        fitW = fitH * srcAsp;
      }

      const longEdge = Math.min(
        2048,
        Math.max(1100, Math.round(Math.max(fitW, fitH) / 64) * 64)
      );
      backingW = srcAsp >= 1 ? longEdge : Math.round(longEdge * srcAsp);
      backingH = srcAsp >= 1 ? Math.round(longEdge / srcAsp) : longEdge;

      canvas.width = backingW;
      canvas.height = backingH;
      canvas.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;

      const refScale = Math.min(backingW, backingH) / 1080;
      cellW = Math.max(Math.round(CELL_SIZE * refScale), 4);
      cellH = Math.max(Math.round(cellW * CELL_ASPECT), 4);
      gridW = Math.max(1, Math.floor(backingW / cellW));
      gridH = Math.max(1, Math.floor(backingH / cellH));

      // Upload cover-fitted source into WxH offscreen 2D canvas over #000000
      srcCanvas.width = backingW;
      srcCanvas.height = backingH;
      if (srcCtx) {
        srcCtx.fillStyle = "#000000";
        srcCtx.fillRect(0, 0, backingW, backingH);
        srcCtx.imageSmoothingEnabled = true;
        srcCtx.imageSmoothingQuality = "high";
        const scale = Math.max(
          backingW / img.naturalWidth,
          backingH / img.naturalHeight
        );
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        srcCtx.drawImage(
          img,
          (backingW - dw) / 2,
          (backingH - dh) / 2,
          dw,
          dh
        );
      }

      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.bindTexture(gl.TEXTURE_2D, srcTex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA8,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        srcCanvas
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.generateMipmap(gl.TEXTURE_2D);

      // Build and upload crisp glyph atlas
      const atlasCanvas = buildGlyphAtlas(cellW, cellH);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA8,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        atlasCanvas
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      // Allocate ping-pong state FBOs
      for (let i = 0; i < 2; i++) {
        gl.bindTexture(gl.TEXTURE_2D, pingTex[i]);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA16F,
          gridW,
          gridH,
          0,
          gl.RGBA,
          gl.HALF_FLOAT,
          null
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        gl.bindFramebuffer(gl.FRAMEBUFFER, fbos[i]);
        gl.framebufferTexture2D(
          gl.FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,
          pingTex[i],
          0
        );
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
          gl.bindTexture(gl.TEXTURE_2D, pingTex[i]);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA8,
            gridW,
            gridH,
            0,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            null
          );
        }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      seedPending = true;
    };

    const sLoc = {
      uSrc: gl.getUniformLocation(stateProg, "uSrc"),
      uPrev: gl.getUniformLocation(stateProg, "uPrev"),
      uGrid: gl.getUniformLocation(stateProg, "uGrid"),
      uCellWidth: gl.getUniformLocation(stateProg, "uCellWidth"),
      uSeed: gl.getUniformLocation(stateProg, "uSeed"),
    };
    const rLoc = {
      uState: gl.getUniformLocation(renderProg, "uState"),
      uAtlas: gl.getUniformLocation(renderProg, "uAtlas"),
      uGrid: gl.getUniformLocation(renderProg, "uGrid"),
      uCellSize: gl.getUniformLocation(renderProg, "uCellSize"),
    };

    const renderFrame = () => {
      if (disposed || !img.complete || img.naturalWidth <= 0) return;

      const writeIdx = pingIdx;
      const readIdx = 1 - pingIdx;
      gl.bindVertexArray(vao);

      // Pass 1: Grid-resolution temporal state pass
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbos[writeIdx]);
      gl.viewport(0, 0, gridW, gridH);
      gl.useProgram(stateProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, srcTex);
      gl.uniform1i(sLoc.uSrc, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, pingTex[readIdx]);
      gl.uniform1i(sLoc.uPrev, 1);
      gl.uniform2f(sLoc.uGrid, gridW, gridH);
      gl.uniform1f(sLoc.uCellWidth, cellW);
      gl.uniform1f(sLoc.uSeed, seedPending ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      seedPending = false;

      // Pass 2: Full-canvas crisp ASCII composite over #000000
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, backingW, backingH);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(renderProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, pingTex[writeIdx]);
      gl.uniform1i(rLoc.uState, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.uniform1i(rLoc.uAtlas, 1);
      gl.uniform2f(rLoc.uGrid, gridW, gridH);
      gl.uniform2f(rLoc.uCellSize, cellW, cellH);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      pingIdx = readIdx;
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ro = new ResizeObserver(() => {
      if (!img.complete || img.naturalWidth <= 0) return;
      setupTexturesAndBuffers();
      renderFrame();
    });
    ro.observe(box);

    img.onload = () => {
      if (disposed) return;
      setupTexturesAndBuffers();
      renderFrame();
      if (!reduced) {
        const tick = () => {
          if (disposed) return;
          renderFrame();
          rafId = window.requestAnimationFrame(tick);
        };
        rafId = window.requestAnimationFrame(tick);
      }
    };
    img.src = "/images/thoughtful-office-call-portrait.png";

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteTexture(srcTex);
      gl.deleteTexture(atlasTex);
      pingTex.forEach((t) => gl.deleteTexture(t));
      fbos.forEach((f) => gl.deleteFramebuffer(f));
      gl.deleteVertexArray(vao);
      gl.deleteProgram(stateProg);
      gl.deleteProgram(renderProg);
    };
  }, []);

  return (
    <div ref={boxRef} className="ascii-stage">
      <canvas
        ref={canvasRef}
        className="ascii-canvas"
        aria-label="MAGALAS studio leadership portrait rendered in live Glow ASCII shader"
      />
    </div>
  );
}
