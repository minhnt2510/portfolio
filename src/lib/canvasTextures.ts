"use client";
import * as THREE from "three";
import { profile } from "@/data/profile";

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function toTexture(c: HTMLCanvasElement, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/* ───────────────────────── Lanyard band ───────────────────────── */
export function bandTexture() {
  const [c, g] = makeCanvas(1024, 64);
  const grad = g.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, "#071a2a");
  grad.addColorStop(0.5, "#0a2c45");
  grad.addColorStop(1, "#071a2a");
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 64);
  g.fillStyle = "#5ce1ff";
  g.fillRect(0, 0, 1024, 3);
  g.fillRect(0, 61, 1024, 3);
  g.font = "700 30px 'Space Grotesk', sans-serif";
  g.textBaseline = "middle";
  const txt = "TAN MINH  ✦  FULL-STACK  ✦  ";
  g.fillStyle = "#e9fbff";
  let x = 10;
  while (x < 1024) {
    g.fillText(txt, x, 34);
    x += g.measureText(txt).width;
  }
  const t = toTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* ───────────────────────── Card front overlay ───────────────────────── */
export function cardOverlayTexture() {
  const W = 840, H = 1200;
  const [c, g] = makeCanvas(W, H);
  // bottom gradient for legibility
  const gr = g.createLinearGradient(0, H * 0.58, 0, H);
  gr.addColorStop(0, "rgba(4,6,14,0)");
  gr.addColorStop(1, "rgba(4,6,14,0.95)");
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  const tg = g.createLinearGradient(0, 0, 0, 200);
  tg.addColorStop(0, "rgba(4,6,14,0.75)");
  tg.addColorStop(1, "rgba(4,6,14,0)");
  g.fillStyle = tg;
  g.fillRect(0, 0, W, 200);

  // slot for the clip
  g.fillStyle = "rgba(0,0,0,0.85)";
  roundRect(g, W / 2 - 70, 34, 140, 26, 13);
  g.fill();
  g.strokeStyle = "rgba(92,225,255,0.6)";
  g.lineWidth = 2;
  g.stroke();

  // corner marks
  g.strokeStyle = "rgba(233,251,255,0.85)";
  g.lineWidth = 4;
  const m = 34, L = 46;
  [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(([x, y, sx, sy]) => {
    g.beginPath();
    g.moveTo(x, y + sy * L);
    g.lineTo(x, y);
    g.lineTo(x + sx * L, y);
    g.stroke();
  });

  g.fillStyle = "#5ce1ff";
  g.font = "500 22px 'JetBrains Mono', monospace";
  g.fillText("ID // " + profile.handle.toUpperCase(), 60, 110);
  g.textAlign = "right";
  g.fillText("LVL 21 ▲", W - 60, 110);
  g.textAlign = "left";

  g.fillStyle = "#ffffff";
  g.font = "700 74px 'Space Grotesk', sans-serif";
  g.fillText("NGUYEN", 60, H - 230);
  g.fillText("TAN MINH", 60, H - 158);
  g.fillStyle = "#ffc857";
  g.font = "500 26px 'JetBrains Mono', monospace";
  g.fillText("FULL-STACK DEVELOPER", 62, H - 108);
  g.fillStyle = "rgba(233,251,255,0.6)";
  g.font = "400 20px 'JetBrains Mono', monospace";
  g.fillText("HCMC · VN   //   HOVER TO SCAN WHEN LOCKED", 62, H - 66);
  return toTexture(c);
}

/* ───────────────────────── Card back ───────────────────────── */
export function cardBackTexture() {
  const W = 840, H = 1200;
  const [c, g] = makeCanvas(W, H);
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#05070f");
  bg.addColorStop(0.55, "#0b1630");
  bg.addColorStop(1, "#1a0820");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  // grid
  g.strokeStyle = "rgba(92,225,255,0.08)";
  g.lineWidth = 1;
  for (let x = 0; x < W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 0; y < H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  // emblem
  const cx = W / 2, cy = 430, R = 170;
  g.save();
  g.shadowColor = "#5ce1ff";
  g.shadowBlur = 40;
  g.strokeStyle = "#ffc857";
  g.lineWidth = 12;
  hex(g, cx, cy, R);
  g.stroke();
  g.strokeStyle = "#5ce1ff";
  g.lineWidth = 5;
  hex(g, cx, cy, R - 34);
  g.stroke();
  g.restore();
  g.fillStyle = "#ffc857";
  g.beginPath();
  g.moveTo(cx + 20, cy - 95); g.lineTo(cx - 34, cy + 12); g.lineTo(cx + 4, cy + 12);
  g.lineTo(cx - 20, cy + 95); g.lineTo(cx + 38, cy - 16); g.lineTo(cx + 2, cy - 16);
  g.closePath(); g.fill();
  g.strokeStyle = "#8ff0ff";
  g.lineWidth = 16;
  g.lineCap = "round";
  g.beginPath(); g.moveTo(cx - 62, cy - 58); g.lineTo(cx - 112, cy); g.lineTo(cx - 62, cy + 58); g.stroke();
  g.beginPath(); g.moveTo(cx + 62, cy - 58); g.lineTo(cx + 112, cy); g.lineTo(cx + 62, cy + 58); g.stroke();

  g.textAlign = "center";
  g.fillStyle = "#ffffff";
  g.font = "700 64px 'Space Grotesk', sans-serif";
  g.fillText("CAPTAIN", cx, 720);
  g.fillText("FULLSTACK", cx, 790);
  g.fillStyle = "#5ce1ff";
  g.font = "500 24px 'JetBrains Mono', monospace";
  g.fillText("ACCESS PASS — ALL LAYERS", cx, 850);
  // barcode
  let x = 140;
  g.fillStyle = "rgba(233,251,255,0.9)";
  let seed = 7;
  while (x < W - 140) {
    seed = (seed * 9301 + 49297) % 233280;
    const w = 2 + (seed % 7);
    g.fillRect(x, 930, w, 110);
    x += w + 3 + (seed % 5);
  }
  g.font = "400 22px 'JetBrains Mono', monospace";
  g.fillStyle = "rgba(233,251,255,0.6)";
  g.fillText("github.com/" + profile.handle + "  ·  " + profile.website.replace("https://", ""), cx, 1090);
  return toTexture(c);
}

/* ───────────────────────── Intro film frames ───────────────────────── */
const frameIdeas = [
  { big: "</>", small: "SCENE 01 — THE FIRST COMMIT", hue: 195 },
  { big: "{ }", small: "SCENE 02 — OBJECTS & STATE", hue: 280 },
  { big: "API", small: "SCENE 03 — CONTRACTS", hue: 30 },
  { big: "WS", small: "SCENE 04 — REAL-TIME", hue: 160 },
  { big: "2004", small: "QUANG NGAI → SAIGON", hue: 340 },
  { big: "DOCKER", small: "SCENE 06 — CONTAINERS", hue: 205 },
  { big: "200 OK", small: "SCENE 07 — SHIPPED", hue: 120 },
  { big: "MINH", small: "STARRING NGUYEN TAN MINH", hue: 45 },
];

export function filmFrameTexture(i: number, photo?: HTMLImageElement | null) {
  const W = 640, H = 400;
  const [c, g] = makeCanvas(W, H);
  const idea = frameIdeas[i % frameIdeas.length];
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, `hsl(${idea.hue} 80% 12%)`);
  bg.addColorStop(1, `hsl(${(idea.hue + 60) % 360} 70% 6%)`);
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  if (photo && i % 4 === 3) {
    // a crop of the avatar, duotone
    const s = Math.min(photo.width, photo.height * 1.6);
    g.globalAlpha = 0.85;
    g.drawImage(photo, (photo.width - s) / 2, photo.height * 0.08, s, s / 1.6, 0, 0, W, H);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "color";
    g.fillStyle = `hsl(${idea.hue} 80% 50%)`;
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "source-over";
  }
  // light leak
  const lk = g.createRadialGradient(W * 0.8, H * 0.2, 10, W * 0.8, H * 0.2, W * 0.7);
  lk.addColorStop(0, `hsla(${(idea.hue + 30) % 360} 100% 65% / 0.5)`);
  lk.addColorStop(1, "transparent");
  g.fillStyle = lk;
  g.fillRect(0, 0, W, H);
  // scanlines
  g.fillStyle = "rgba(0,0,0,0.18)";
  for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 1);
  g.fillStyle = "#ffffff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `700 ${idea.big.length > 4 ? 110 : 150}px 'Space Grotesk', sans-serif`;
  g.shadowColor = `hsl(${idea.hue} 100% 60%)`;
  g.shadowBlur = 30;
  g.fillText(idea.big, W / 2, H / 2 - 10);
  g.shadowBlur = 0;
  g.font = "500 20px 'JetBrains Mono', monospace";
  g.fillStyle = "rgba(255,255,255,0.75)";
  g.fillText(idea.small, W / 2, H - 46);
  return toTexture(c);
}

/** Film border with sprocket holes (alpha). */
export function filmBorderTexture() {
  const W = 512, H = 380;
  const [c, g] = makeCanvas(W, H);
  g.fillStyle = "#0b0b0d";
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "destination-out";
  // picture window
  roundRect(g, 26, 52, W - 52, H - 104, 10);
  g.fill();
  // sprockets
  for (let x = 14; x < W; x += 42) {
    roundRect(g, x, 14, 22, 24, 4); g.fill();
    roundRect(g, x, H - 38, 22, 24, 4); g.fill();
  }
  g.globalCompositeOperation = "source-over";
  g.fillStyle = "rgba(255,190,90,0.55)";
  g.font = "500 12px 'JetBrains Mono', monospace";
  g.fillText("KODAK-ISH 5219 ▸ MINH", 30, 48);
  return toTexture(c);
}

/** Classic film-leader countdown, redrawn each frame. */
export function createCountdown() {
  const W = 640, H = 400;
  const [c, g] = makeCanvas(W, H);
  const tex = toTexture(c);
  const draw = (t: number) => {
    // t in seconds since start; numbers 3..1 each 1s
    const n = Math.max(1, 3 - Math.floor(t));
    const f = t % 1;
    g.fillStyle = "#d9d2c3";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#8c8578";
    g.beginPath();
    g.moveTo(W / 2, H / 2);
    g.arc(W / 2, H / 2, 400, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2);
    g.closePath();
    g.fill();
    g.strokeStyle = "#222";
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke();
    g.lineWidth = 5;
    [150, 120].forEach((r) => { g.beginPath(); g.arc(W / 2, H / 2, r, 0, Math.PI * 2); g.stroke(); });
    g.fillStyle = "#111";
    g.font = "700 190px 'Space Grotesk', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(String(n), W / 2, H / 2 + 10);
    // grain
    for (let i = 0; i < 260; i++) {
      g.fillStyle = Math.random() > 0.5 ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.3)";
      g.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }
    tex.needsUpdate = true;
  };
  draw(0);
  return { tex, draw };
}

/* helpers */
function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function hex(g: CanvasRenderingContext2D, cx: number, cy: number, R: number) {
  g.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    if (i) g.lineTo(x, y); else g.moveTo(x, y);
  }
  g.closePath();
}
