import { BLACK, GREY, SOFT, WHITE, YELLOW } from "../colors";
import { mix } from "../math";
import { type Art, fill } from "./types";

interface Bubble {
  x: number;
  y: number;
  goal: number;
  radius: number;
  color: string;
}

const TRIES_PER_FRAME = 12;
const SMALLEST = 5;
const BIGGEST = 120;
const MOST = 330;
const REMOVED_AT_ONCE = 40;
const INKS = [WHITE, WHITE, GREY, SOFT];

function pickColor(): string {
  if (Math.random() < 0.06) {
    return YELLOW;
  }

  return INKS[Math.floor(Math.random() * INKS.length)];
}

/** Circles that fill every gap. */
export const bubbles: Art = (surface) => {
  const { context, width, height } = surface;
  const limit = Math.min(BIGGEST, width * 0.28);
  let all: Bubble[] = [];

  const add = (): void => {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const goal = all.reduce((room, other) => {
      const gap = Math.hypot(other.x - x, other.y - y) - other.goal - 3;

      return Math.min(room, gap);
    }, limit);

    if (goal > SMALLEST) {
      all.push({ x, y, goal, radius: 0, color: pickColor() });
    }
  };

  return () => {
    for (let attempt = 0; attempt < TRIES_PER_FRAME; attempt++) {
      add();
    }

    if (all.length > MOST) {
      all = all.slice(REMOVED_AT_ONCE);
    }

    fill(surface, BLACK);

    for (const bubble of all) {
      bubble.radius = mix(bubble.radius, bubble.goal, 0.07);
      context.fillStyle = bubble.color;
      context.beginPath();
      context.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
      context.fill();
    }
  };
};
