import { BLACK, PINK, WHITE } from "../colors";
import { type Art, fill } from "./types";

interface Bird {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const COUNT = 130;
const SPEED = 2;
const SIGHT = 70;
const TOO_CLOSE = 42;
const EDGE = 40;

/** Birds steer the way their neighbours fly, without bumping into them. */
function steer(bird: Bird, birds: Bird[]): void {
  let pullX = 0;
  let pullY = 0;
  let sumX = 0;
  let sumY = 0;
  let near = 0;

  for (const other of birds) {
    const dx = other.x - bird.x;
    const dy = other.y - bird.y;
    const gap = Math.hypot(dx, dy);

    if (gap === 0 || gap >= SIGHT) {
      continue;
    }

    const away = gap < TOO_CLOSE ? 1 / gap / 6 : 0;

    near++;
    sumX += other.vx;
    sumY += other.vy;
    pullX += dx * (0.0002 - away);
    pullY += dy * (0.0002 - away);
  }

  bird.vx += pullX;
  bird.vy += pullY;

  if (near) {
    bird.vx += (sumX / near - bird.vx) * 0.06;
    bird.vy += (sumY / near - bird.vy) * 0.06;
  }
}

function move(bird: Bird, width: number, height: number): void {
  const speed = Math.hypot(bird.vx, bird.vy) || 1;

  bird.vx *= SPEED / speed;
  bird.vy *= SPEED / speed;
  bird.x = (bird.x + bird.vx + width + EDGE) % (width + EDGE);
  bird.y = (bird.y + bird.vy + height + EDGE) % (height + EDGE);
}

function drawBird(
  context: CanvasRenderingContext2D,
  bird: Bird,
  color: string,
): void {
  context.save();
  context.translate(bird.x - EDGE / 2, bird.y - EDGE / 2);
  context.rotate(Math.atan2(bird.vy, bird.vx));
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(20, 0);
  context.lineTo(-13, 11);
  context.lineTo(-6, 0);
  context.lineTo(-13, -11);
  context.fill();
  context.restore();
}

export const flock: Art = (surface) => {
  const { context, width, height } = surface;
  const birds: Bird[] = Array.from({ length: COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.random() - 0.5,
    vy: Math.random() - 0.5,
  }));

  return () => {
    fill(surface, BLACK);
    birds.forEach((bird, index) => {
      steer(bird, birds);
      move(bird, width, height);
      drawBird(context, bird, index % 13 ? WHITE : PINK);
    });
  };
};
