export function mix(from: number, to: number, share: number): number {
  return from + (to - from) * share;
}

export function clamp(value: number, low = 0, high = 1): number {
  return Math.min(Math.max(value, low), high);
}

export function ease(share: number): number {
  return share * share * (3 - 2 * share);
}

export function shuffle<T>(items: T[]): T[] {
  for (let index = items.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));

    [items[index], items[other]] = [items[other], items[index]];
  }

  return items;
}

/** The same text always gives the same number. */
export function hash(text: string): number {
  const start = 2166136261;
  const step = 16777619;

  return [...text.trim().toLowerCase()].reduce(
    (sum, letter) => Math.imul(sum ^ letter.codePointAt(0)!, step) >>> 0,
    start,
  );
}

/** Random numbers that come out the same for the same seed. */
export function createRandom(seed: number): () => number {
  const limit = 4294967296;
  let state = seed;

  return () => {
    state = (state * 1664525 + 1013904223) % limit;

    return state / limit;
  };
}
