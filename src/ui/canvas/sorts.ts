export type Swap = [number, number];
export type Sort = (order: number[]) => Generator<Swap, void>;

function swap(order: number[], one: number, other: number): Swap {
  [order[one], order[other]] = [order[other], order[one]];

  return [one, other];
}

function* quick(
  order: number[],
  low = 0,
  high = order.length - 1,
): Generator<Swap, void> {
  if (low >= high) {
    return;
  }

  const pivot = order[(low + high) >> 1];
  let left = low;
  let right = high;

  while (left <= right) {
    while (order[left] < pivot) {
      left++;
    }

    while (order[right] > pivot) {
      right--;
    }

    if (left <= right) {
      yield swap(order, left, right);
      left++;
      right--;
    }
  }

  yield* quick(order, low, right);
  yield* quick(order, left, high);
}

function* sink(
  order: number[],
  start: number,
  end: number,
): Generator<Swap, void> {
  let root = start;

  while (root * 2 + 1 < end) {
    let child = root * 2 + 1;

    if (child + 1 < end && order[child + 1] > order[child]) {
      child++;
    }

    if (order[root] >= order[child]) {
      return;
    }

    yield swap(order, root, child);
    root = child;
  }
}

function* heap(order: number[]): Generator<Swap, void> {
  for (let root = (order.length >> 1) - 1; root >= 0; root--) {
    yield* sink(order, root, order.length);
  }

  for (let end = order.length - 1; end > 0; end--) {
    yield swap(order, 0, end);
    yield* sink(order, 0, end);
  }
}

function* insertion(order: number[]): Generator<Swap, void> {
  for (let next = 1; next < order.length; next++) {
    for (
      let index = next;
      index > 0 && order[index - 1] > order[index];
      index--
    ) {
      yield swap(order, index - 1, index);
    }
  }
}

export const SORTS = {
  Quicksort: (order) => quick(order),
  Heapsort: heap,
  Insertion: insertion,
} satisfies Record<string, Sort>;

export type SortName = keyof typeof SORTS;

export function countSwaps(sort: Sort, order: number[]): number {
  return [...sort([...order])].length;
}
