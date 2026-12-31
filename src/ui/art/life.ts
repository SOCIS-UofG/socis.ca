import { BLUE, RAISED, WHITE } from "../colors";
import { type Art, fill } from "./types";

const CELL = 16;
const FRAMES_PER_STEP = 7;
const NEIGHBOURS = [-1, 0, 1]
  .flatMap((y) => [-1, 0, 1].map((x) => [x, y]))
  .filter(([x, y]) => x !== 0 || y !== 0);

/** The game of life. */
export const life: Art = (surface) => {
  const { context, width, height } = surface;
  const columns = Math.ceil(width / CELL);
  const rows = Math.ceil(height / CELL);
  let cells = Array.from(
    { length: columns * rows },
    () => Math.random() < 0.32,
  );
  let frame = 0;

  const countNeighbours = (index: number): number => {
    const column = index % columns;
    const row = Math.floor(index / columns);

    return NEIGHBOURS.filter(([x, y]) => {
      const nextRow = (row + y + rows) % rows;
      const nextColumn = (column + x + columns) % columns;

      return cells[nextRow * columns + nextColumn];
    }).length;
  };

  const step = (): void => {
    cells = cells.map((isAlive, index) => {
      const near = countNeighbours(index);
      const isBornAnyway = Math.random() < 0.0006;

      return near === 3 || (isAlive && near === 2) || isBornAnyway;
    });
  };

  return () => {
    if (frame++ % FRAMES_PER_STEP === 0) {
      step();
    }

    fill(surface, RAISED);
    cells.forEach((isAlive, index) => {
      if (!isAlive) {
        return;
      }

      const x = (index % columns) * CELL;
      const y = Math.floor(index / columns) * CELL;

      context.fillStyle = index % 17 ? WHITE : BLUE;
      context.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
    });
  };
};
