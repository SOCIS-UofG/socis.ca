import { RAISED, WHITE } from "../colors";
import { type Art, fill } from "./types";

const CELL = 20;

/** Two waves that meet. */
export const waves: Art = (surface) => {
  const { context, width, height } = surface;

  const getWave = (x: number, y: number, time: number): number => {
    const one = Math.hypot(x - width * 0.2, y - height * 0.3);
    const other = Math.hypot(x - width * 0.9, y - height * 0.8);

    return (
      Math.sin(one * 0.045 - time * 2) + Math.sin(other * 0.045 - time * 1.6)
    );
  };

  return (time) => {
    fill(surface, RAISED);
    context.fillStyle = WHITE;

    for (let y = CELL / 2; y < height + CELL; y += CELL) {
      for (let x = CELL / 2; x < width + CELL; x += CELL) {
        const size = (getWave(x, y, time) + 2) / 4;

        context.beginPath();
        context.arc(x, y, size * CELL * 0.62, 0, Math.PI * 2);
        context.fill();
      }
    }
  };
};
