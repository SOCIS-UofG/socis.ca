import { RAISED, WHITE } from "../colors";
import { type Art, fill } from "./types";

const CELL = 12;
const FRAMES_PER_ROW = 5;

function getNextRow(row: boolean[]): boolean[] {
  return row.map((isOn, index) => {
    const left = row.at(index - 1) ?? false;
    const right = row[(index + 1) % row.length];

    return left !== (isOn || right);
  });
}

/** Rule 30: every row is made from the one above it. */
export const rule30: Art = (surface) => {
  const { context, width, height } = surface;
  const columns = Math.ceil(width / CELL) + 2;
  const rows = Math.ceil(height / CELL) + 1;
  const middle = columns >> 1;
  const lines = [
    Array.from({ length: columns }, (_, index) => index === middle),
  ];
  let frame = 0;

  while (lines.length < rows) {
    lines.push(getNextRow(lines.at(-1)!));
  }

  return () => {
    if (frame++ % FRAMES_PER_ROW === 0) {
      lines.push(getNextRow(lines.at(-1)!));
      lines.shift();
    }

    fill(surface, RAISED);
    context.fillStyle = WHITE;
    lines.forEach((line, row) => {
      line.forEach((isOn, column) => {
        if (isOn) {
          context.fillRect(column * CELL, row * CELL, CELL + 0.4, CELL + 0.4);
        }
      });
    });
  };
};
