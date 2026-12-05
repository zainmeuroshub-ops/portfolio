import * as THREE from "three";

type Token = [text: string, color: string];
export type CodeLine = Token[];

const C = {
  kw: "#c084fc",
  fn: "#22d3ee",
  str: "#fbbf24",
  var: "#f8fafc",
  com: "#64748b",
  tag: "#f472b6",
  num: "#60a5fa",
  p: "#94a3b8",
};

export const CODE_SNIPPETS: Record<string, CodeLine[]> = {
  api: [
    [["// GraphQL resolver — Node.js", C.com]],
    [["const ", C.kw], ["resolvers", C.var], [" = {", C.p]],
    [["  Query", C.fn], [": {", C.p]],
    [["    documents", C.fn], [": ", C.p], ["async ", C.kw], ["(_, { siteId }, ctx) => {", C.p]],
    [["      await ", C.kw], ["can", C.fn], ["(ctx.user, ", C.p], ["'read'", C.str], [", siteId);", C.p]],
    [["      return ", C.kw], ["Doc", C.var], [".", C.p], ["find", C.fn], ["({ siteId })", C.p]],
    [["        .", C.p], ["select", C.fn], ["(", C.p], ["'title key size'", C.str], [");", C.p]],
    [["    },", C.p]],
    [["  },", C.p]],
    [["};", C.p]],
    [["", C.p]],
    [["export ", C.kw], ["const ", C.kw], ["upload", C.fn], [" = ", C.p], ["async ", C.kw], ["(file) =>", C.p]],
    [["  s3", C.var], [".", C.p], ["putObject", C.fn], ["({ Bucket, Key: file.id });", C.p]],
  ],
  react: [
    [["export function ", C.kw], ["DynamicForm", C.fn], ["({ schema }) {", C.p]],
    [["  const ", C.kw], ["[values, set]", C.var], [" = ", C.p], ["useState", C.fn], ["({});", C.p]],
    [["  return ", C.kw], ["(", C.p]],
    [["    <", C.p], ["form", C.tag], [" onSubmit", C.fn], ["={save}>", C.p]],
    [["      {schema.fields.", C.p], ["map", C.fn], ["((f) => (", C.p]],
    [["        <", C.p], ["Field", C.tag], [" key", C.fn], ["={f.id} {...f} />", C.p]],
    [["      ))}", C.p]],
    [["    </", C.p], ["form", C.tag], [">", C.p]],
    [["  );", C.p]],
    [["}", C.p]],
  ],
  pwa: [
    [["// offline-first sync", C.com]],
    [["self", C.var], [".", C.p], ["addEventListener", C.fn], ["(", C.p], ["'sync'", C.str], [", (e) => {", C.p]],
    [["  e.", C.p], ["waitUntil", C.fn], ["(", C.p], ["flushQueue", C.fn], ["());", C.p]],
    [["});", C.p]],
    [["", C.p]],
    [["const ", C.kw], ["TTL", C.var], [" = ", C.p], ["60", C.num], [" * ", C.p], ["1000", C.num], [";", C.p]],
    [["status", C.var], [": ", C.p], ["'synced'", C.str], [" ✓", C.fn]],
  ],
};

/** Draws syntax-highlighted code to a canvas. `repeat` tiles it vertically so it can scroll seamlessly. */
export function makeCodeTexture(lines: CodeLine[], opts: { width?: number; height?: number; bg?: string; repeat?: number; fontSize?: number } = {}) {
  const { width = 512, height = 320, bg = "rgba(8,11,31,0.92)", repeat = 1, fontSize = 20 } = opts;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height * repeat;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textBaseline = "top";
  const lh = fontSize * 1.55;
  for (let r = 0; r < repeat; r++) {
    let y = r * height + 18;
    lines.forEach((line, i) => {
      ctx.fillStyle = "rgba(148,163,184,0.35)";
      ctx.fillText(String(i + 1).padStart(2, " "), 12, y);
      let x = 56;
      line.forEach(([text, color]) => {
        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
        x += ctx.measureText(text).width;
      });
      y += lh;
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat > 1) {
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 1 / repeat);
  }
  return tex;
}

/** Glowing pill-shaped tech label. */
export function makeLabelTexture(text: string, color: string, glyph: string) {
  const w = 512;
  const h = 160;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const r = 70;
  const pad = 10;
  const path = () => {
    ctx.beginPath();
    ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, r);
  };
  path();
  ctx.fillStyle = "rgba(10,14,40,0.86)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  path();
  ctx.stroke();
  ctx.shadowBlur = 0;

  // glyph badge
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  ctx.arc(h / 2 + 4, h / 2, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.font = `700 44px "Space Grotesk", system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(glyph, h / 2 + 4, h / 2 + 2);

  ctx.textAlign = "left";
  ctx.fillStyle = "#f8fafc";
  ctx.font = `600 52px "Space Grotesk", system-ui, sans-serif`;
  ctx.fillText(text, h + 10, h / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Big glowing code symbol such as `</>` or `{ }`. */
export function makeSymbolTexture(symbol: string, color: string) {
  const s = 256;
  const canvas = document.createElement("canvas");
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext("2d")!;
  ctx.font = `700 120px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = color;
  ctx.shadowBlur = 30;
  ctx.fillStyle = color;
  ctx.fillText(symbol, s / 2, s / 2);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffffff";
  ctx.globalAlpha = 0.85;
  ctx.fillText(symbol, s / 2, s / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Soft radial sprite used for particles and glow halos. */
export function makeGlowTexture() {
  const s = 64;
  const canvas = document.createElement("canvas");
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.6)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}
