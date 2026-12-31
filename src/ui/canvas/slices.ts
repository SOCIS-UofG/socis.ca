import { BLACK, BLUE, GREEN, PINK, WHITE, YELLOW } from "../colors";
import { clamp, mix, shuffle } from "../math";
import { prefersStill } from "./animate";
import { fit, type Surface } from "./fit";
import { countSwaps, SORTS, type SortName, type Swap } from "./sorts";
import { drawWord, NAV_HEIGHT } from "./word";

/** The sorting always takes about this long, whichever way you pick. */
const SORT_SECONDS = 3.2;
const REST_SECONDS = 0.55;
const STRIP_WIDTH = 13;
const FEWEST_STRIPS = 34;
const MOST_STRIPS = 110;
const PUSH = 9;
const OVERLAP = 0.6;
const SPARKS = [PINK, BLUE, YELLOW, GREEN];

export interface Slices {
  draw: (seconds: number, time: number) => void;
  resize: () => void;
  push: (x: number) => void;
  mixUp: (sort?: SortName) => void;
}

/** A huge word cut into strips, which get shuffled and sort themselves again. */
export function createSlices(canvas: HTMLCanvasElement, text: string): Slices {
  const isStill = prefersStill();
  let surface: Surface;
  let word: HTMLCanvasElement;
  let sortName: SortName = "Quicksort";
  let order: number[] = [];
  let places: number[] = [];
  let steps: Generator<Swap, void> | null = null;
  let swapsPerSecond = 0;
  let owed = 0;
  let restUntil = 0;
  const swappedAt = new Map<number, number>();

  const measure = (): void => {
    surface = fit(canvas);
    word = drawWord(surface, text, { ground: BLACK, ink: WHITE });

    const count = Math.round(
      clamp(surface.width / STRIP_WIDTH, FEWEST_STRIPS, MOST_STRIPS),
    );

    if (order.length !== count) {
      order = Array.from({ length: count }, (_, index) => index);
      places = [...order];
      steps = null;
    }
  };

  const rest = (): void => {
    steps = null;
    restUntil = performance.now() / 1000 + REST_SECONDS;
  };

  const startSorting = (): void => {
    const sort = SORTS[sortName];

    swapsPerSecond = countSwaps(sort, order) / SORT_SECONDS;
    steps = sort(order);
    owed = 0;
  };

  const sortSome = (seconds: number, time: number): void => {
    owed += swapsPerSecond * seconds;

    while (steps && owed >= 1) {
      const step = steps.next();

      owed--;

      if (step.done) {
        steps = null;
      } else {
        step.value.forEach((place) => swappedAt.set(order[place], time));
      }
    }
  };

  const drawStrip = (slice: number, time: number): void => {
    const { context, width, height, ratio } = surface;
    const strip = width / order.length;
    const heat = clamp(1 - (time - (swappedAt.get(slice) ?? -Infinity)) * 2.4);
    const away = clamp(Math.abs(places[slice] - slice) / 14);
    const x = places[slice] * strip;
    const direction = slice % 2 ? 1 : -1;
    const lift = heat * height * 0.05 * direction;

    context.drawImage(
      word,
      slice * strip * ratio,
      0,
      strip * ratio,
      height * ratio,
      x,
      lift,
      strip + OVERLAP,
      height,
    );

    if (heat > 0 || away > 0) {
      context.globalCompositeOperation = "multiply";
      context.globalAlpha = Math.max(heat, away * 0.92);
      context.fillStyle = SPARKS[slice % SPARKS.length];
      context.fillRect(x, 0, strip + OVERLAP, height);
      context.globalCompositeOperation = "source-over";
      context.globalAlpha = 1;
    }
  };

  const draw = (seconds: number, time: number): void => {
    if (!word.width || !word.height) {
      measure();

      return;
    }

    if (restUntil && time > restUntil) {
      restUntil = 0;
      startSorting();
    }

    sortSome(seconds, time);

    const { context, width, height } = surface;
    const follow = 1 - Math.exp(-seconds * 16);

    context.fillStyle = BLACK;
    context.fillRect(0, 0, width, height);
    order.forEach((slice, place) => {
      places[slice] = mix(places[slice], place, follow);
      drawStrip(slice, time);
    });

    // The links at the top stay readable
    context.fillStyle = BLACK;
    context.fillRect(0, 0, width, NAV_HEIGHT);
  };

  /** Resizing empties the canvas, so this draws right away instead of leaving a blank frame. */
  const resize = (): void => {
    measure();
    draw(0, performance.now() / 1000);
  };

  const mixUp = (sort: SortName = sortName): void => {
    sortName = sort;

    if (!isStill) {
      shuffle(order);
      swappedAt.clear();
      rest();
    }
  };

  /** Dragging a mouse or a finger over the word pushes the strips out of order. */
  const push = (x: number): void => {
    const place = Math.floor((x / surface.width) * order.length);

    if (isStill || order[place] === undefined) {
      return;
    }

    const step = Math.random() > 0.5 ? PUSH : -PUSH;
    const other = clamp(place + step, 0, order.length - 1);

    [order[place], order[other]] = [order[other], order[place]];
    rest();
  };

  measure();
  mixUp();

  return { draw, resize, push, mixUp };
}
