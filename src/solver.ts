// Steady heat equation -div(k grad u) = 1 on the unit square, u = 0 on the edges.
// k jumps from 1 to `ratio` inside a closed curve. Finite volumes, solved by over-relaxation.

export interface Shape { x: number; y: number }

export const radius = (angle: number): number =>
  0.23 * (1 + 0.2 * Math.cos(3 * angle) + 0.08 * Math.cos(2 * angle + 1));

export class HeatSolver {
  readonly n: number;
  readonly u: Float64Array;
  east: Float64Array;
  south: Float64Array;

  constructor(n: number) {
    this.n = n;
    this.u = new Float64Array((n + 1) ** 2);
    this.east = new Float64Array((n + 1) ** 2);
    this.south = new Float64Array((n + 1) ** 2);
  }

  setMaterial(shape: Shape, ratio: number): void {
    const { n } = this, h = 1 / n;
    const k = (i: number, j: number): number => {
      const dx = i * h - shape.x, dy = j * h - shape.y;
      return Math.hypot(dx, dy) < radius(Math.atan2(dy, dx)) ? ratio : 1;
    };
    for (let j = 0; j <= n; j++)
      for (let i = 0; i <= n; i++) {
        const here = k(i, j), right = k(i + 1, j), below = k(i, j + 1), p = j * (n + 1) + i;
        // The harmonic mean keeps heat flux continuous across the jump.
        this.east[p] = (2 * here * right) / (here + right);
        this.south[p] = (2 * here * below) / (here + below);
      }
  }

  // One sweep; returns the largest change, for the convergence test.
  sweep(): number {
    const { n, u, east, south } = this, w = n + 1, source = 1 / (n * n);
    const omega = 2 / (1 + Math.sin(Math.PI / n));
    let change = 0;
    for (let j = 1; j < n; j++)
      for (let i = 1; i < n; i++) {
        const p = j * w + i;
        const e = east[p]!, o = east[p - 1]!, s = south[p]!, t = south[p - w]!;
        const next = (e * u[p + 1]! + o * u[p - 1]! + s * u[p + w]! + t * u[p - w]! + source) / (e + o + s + t);
        const d = omega * (next - u[p]!);
        u[p] = u[p]! + d;
        change = Math.max(change, Math.abs(d));
      }
    return change;
  }

  peak(): number {
    return this.u.reduce((a, b) => Math.max(a, b), 0);
  }
}
