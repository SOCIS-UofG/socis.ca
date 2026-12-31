import { BLACK, GREY, ORANGE, WHITE } from "../colors";
import { type Art, fill } from "./types";

interface Dot {
  x: number;
  y: number;
  life: number;
}

const COUNT = 420;
const SPEED = 2.2;
const FADE = "rgb(11 11 12 / 4%)";

function pickColor(index: number): string {
  if (index % 9 === 0) {
    return ORANGE;
  }

  return index % 2 ? GREY : WHITE;
}

/** Dots that follow a wind that keeps on turning. */
export const flow: Art = (surface) => {
  const { context, width, height } = surface;
  const createDot = (life: number): Dot => ({
    x: Math.random() * width,
    y: Math.random() * height,
    life,
  });
  const dots = Array.from({ length: COUNT }, () =>
    createDot(Math.random() * 200),
  );

  const isGone = ({ x, y, life }: Dot): boolean => {
    return life < 0 || x < 0 || y < 0 || x > width || y > height;
  };

  fill(surface, BLACK);

  return (time) => {
    fill(surface, FADE);
    context.lineWidth = 2.4;
    dots.forEach((dot, index) => {
      const turn =
        (Math.sin(dot.x * 0.006 + time * 0.15) +
          Math.cos(dot.y * 0.008 - time * 0.1)) *
        2.4;

      context.strokeStyle = pickColor(index);
      context.beginPath();
      context.moveTo(dot.x, dot.y);
      dot.x += Math.cos(turn) * SPEED;
      dot.y += Math.sin(turn) * SPEED;
      dot.life--;
      context.lineTo(dot.x, dot.y);
      context.stroke();

      if (isGone(dot)) {
        dots[index] = createDot(120 + Math.random() * 160);
      }
    });
  };
};
