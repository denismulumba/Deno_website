// Draws the heat solver in the page header. build.ts strips the types and inlines this file.
import { HeatSolver, radius, type Shape } from "./solver.ts";

const canvas = document.querySelector<HTMLCanvasElement>("#field")!;
const slider = document.querySelector<HTMLInputElement>("#ratio")!;
const readout = document.querySelector<HTMLOutputElement>("#ratio-text")!;
const ctx = canvas.getContext("2d")!;
const size = canvas.width;
const image = ctx.createImageData(size, size);
const solver = new HeatSolver(80);
const shape: Shape = { x: 0.5, y: 0.5 };
const still = matchMedia("(prefers-reduced-motion: reduce)");
const bands = 12;
let palette: number[][] = [];
let ink = "";
let running = false;

function readColors(): void {
  const css = getComputedStyle(document.documentElement);
  const rgb = (name: string): number[] => {
    const hex = css.getPropertyValue(name).trim();
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  const stops = ["--bg", "--heat-1", "--heat-2", "--heat-3"].map(rgb);
  palette = Array.from({ length: bands + 1 }, (_, b) => {
    const t = (b / bands) * (stops.length - 1), i = Math.min(Math.floor(t), stops.length - 2);
    return stops[i]!.map((c, k) => c + (stops[i + 1]![k]! - c) * (t - i));
  });
  ink = css.getPropertyValue("--ink");
}

function draw(): void {
  const { n, u } = solver, w = n + 1, scale = bands / (solver.peak() || 1);
  for (let y = 0, q = 0; y < size; y++) {
    const gy = (y / size) * n, j = Math.floor(gy), fy = gy - j;
    for (let x = 0; x < size; x++, q += 4) {
      const gx = (x / size) * n, i = Math.floor(gx), fx = gx - i, p = j * w + i;
      const top = u[p]! * (1 - fx) + u[p + 1]! * fx, low = u[p + w]! * (1 - fx) + u[p + w + 1]! * fx;
      const color = palette[Math.floor((top * (1 - fy) + low * fy) * scale)]!;
      image.data[q] = color[0]!;
      image.data[q + 1] = color[1]!;
      image.data[q + 2] = color[2]!;
      image.data[q + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  ctx.beginPath();
  for (let a = 0; a < 180; a++) {
    const t = (a / 180) * 2 * Math.PI, r = radius(t);
    ctx.lineTo((shape.x + r * Math.cos(t)) * size, (shape.y + r * Math.sin(t)) * size);
  }
  ctx.closePath();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.stroke();
}

function frame(): void {
  let change = 1;
  const sweeps = still.matches ? 2000 : 5;
  for (let s = 0; s < sweeps && change > 1e-7; s++) change = solver.sweep();
  draw();
  running = change > 1e-7;
  if (running) requestAnimationFrame(frame);
}

function update(): void {
  const ratio = 10 ** Number(slider.value);
  const times = (r: number): string => `${r < 9.95 ? r.toFixed(1) : "10"}×`;
  readout.textContent =
    Math.abs(ratio - 1) < 0.01 ? "the same as outside" : ratio > 1 ? `${times(ratio)} better than outside` : `${times(1 / ratio)} worse than outside`;
  solver.setMaterial(shape, ratio);
  if (!running) {
    running = true;
    requestAnimationFrame(frame);
  }
}

function moveTo(x: number, y: number): void {
  const clamp = (v: number): number => Math.min(0.68, Math.max(0.32, v));
  shape.x = clamp(x);
  shape.y = clamp(y);
  update();
}

let grab: Shape | null = null;
const at = (e: PointerEvent): Shape => {
  const box = canvas.getBoundingClientRect();
  return { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
};
canvas.addEventListener("pointerdown", (e) => {
  const p = at(e);
  grab = { x: p.x - shape.x, y: p.y - shape.y };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (!grab) return;
  const p = at(e);
  moveTo(p.x - grab.x, p.y - grab.y);
});
for (const end of ["pointerup", "pointercancel"]) canvas.addEventListener(end, () => { grab = null; });
canvas.addEventListener("keydown", (e) => {
  const step = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key];
  if (!step) return;
  e.preventDefault();
  moveTo(shape.x + step[0]! * 0.02, shape.y + step[1]! * 0.02);
});
slider.addEventListener("input", update);
new MutationObserver(() => { readColors(); draw(); }).observe(document.documentElement, { attributeFilter: ["data-theme"] });

readColors();
update();
