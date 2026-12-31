import { RAISED, WHITE } from "../colors";
import { shuffle } from "../math";
import { type Art, fill } from "./types";

const CELL = 26;
const STEPS_PER_FRAME = 2;
const DUG_AT_START = 0.7;

/** A maze that digs itself. */
export const maze: Art = (surface) => {
  const { context, width, height } = surface;
  const columns = Math.ceil(width / CELL);
  const rows = Math.ceil(height / CELL);
  let seen = new Set<number>();
  let trail: number[] = [];

  const restart = (): void => {
    fill(surface, RAISED);
    seen = new Set([0]);
    trail = [0];
  };

  const findNext = (index: number): number | undefined => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const around = shuffle([
      [column + 1, row],
      [column - 1, row],
      [column, row + 1],
      [column, row - 1],
    ]);

    return around
      .filter(([x, y]) => x >= 0 && y >= 0 && x < columns && y < rows)
      .map(([x, y]) => y * columns + x)
      .find((next) => !seen.has(next));
  };

  const goTo = (index: number, move: "moveTo" | "lineTo"): void => {
    const x = ((index % columns) + 0.5) * CELL;
    const y = (Math.floor(index / columns) + 0.5) * CELL;

    context[move](x, y);
  };

  const dig = (): void => {
    const here = trail.at(-1);

    if (here === undefined) {
      restart();

      return;
    }

    const next = findNext(here);

    if (next === undefined) {
      trail.pop();

      return;
    }

    seen.add(next);
    trail.push(next);
    context.strokeStyle = WHITE;
    context.lineWidth = CELL * 0.62;
    context.lineCap = "square";
    context.beginPath();
    goTo(here, "moveTo");
    goTo(next, "lineTo");
    context.stroke();
  };

  restart();

  for (let step = 0; step < columns * rows * DUG_AT_START; step++) {
    dig();
  }

  return () => {
    for (let step = 0; step < STEPS_PER_FRAME; step++) {
      dig();
    }
  };
};
