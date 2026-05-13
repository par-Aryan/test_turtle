// Simple mathematical helper functions for galaxy simulation
export function hash(seed: number): number {
  const p = (seed * 0.1031) % 1;
  const h = p + 19.19;
  return ((h * (h + 47.43)) * p) % 1;
}