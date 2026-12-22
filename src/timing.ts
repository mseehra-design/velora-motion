/** Frame-based timing helpers. No browser clocks or randomness. */
export const clamp01 = (n: number): number => Math.max(0, Math.min(1, n));

export function progress(frame: number, start = 0, duration = 24): number {
  if (![frame, start, duration].every(Number.isFinite) || duration <= 0) {
    throw new RangeError('Timing must be finite and duration must be positive.');
  }
  return clamp01((frame - start) / duration);
}

export function easeOutCubic(t: number): number {
  return 1 - (1 - clamp01(t)) ** 3;
}

export function smoothstep(t: number): number {
  const p = clamp01(t);
  return p * p * (3 - 2 * p);
}

export function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * clamp01(t);
}

export function staggerProgress(frame: number, index: number, start: number, duration: number, stagger: number): number {
  if (!Number.isInteger(index) || index < 0 || !Number.isFinite(stagger) || stagger < 0) {
    throw new RangeError('Index must be a nonnegative integer and stagger must be nonnegative.');
  }
  return easeOutCubic(progress(frame, start + index * stagger, duration));
}
