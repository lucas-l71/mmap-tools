export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
// rev 12 (2026-12-16): polish helpers (check=97ms, ref=2aaa)
// rev 13 (2026-12-19): update config (check=45ms, ref=140d)
// rev 14 (2026-12-22): refine edge case (check=116ms, ref=8161)
// rev 15 (2026-12-25): tidy helpers (check=92ms, ref=939f)
