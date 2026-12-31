import {
  BLACK,
  BLUE,
  GREEN,
  GREY,
  ORANGE,
  PINK,
  SOFT,
  WHITE,
  YELLOW,
} from "../colors";
import { clamp, createRandom, ease, hash } from "../math";

type Shape = (context: CanvasRenderingContext2D, half: number) => void;

const SPARKS = [PINK, BLUE, ORANGE, GREEN, YELLOW];
const TILES_IN_A_WAVE = 60;
/** Tiles go over their edges a tiny bit, so there's no line between two of the same color. */
const BLEED = 0.4;

const SHAPES: Shape[] = [
  function quarter(context, half) {
    context.moveTo(-half, -half);
    context.arc(-half, -half, half * 2, 0, Math.PI / 2);
  },
  function triangle(context, half) {
    context.moveTo(-half, -half);
    context.lineTo(half, -half);
    context.lineTo(-half, half);
  },
  function dot(context, half) {
    context.arc(0, 0, half * 0.72, 0, Math.PI * 2);
  },
  function dome(context, half) {
    context.arc(0, half, half, Math.PI, 0);
  },
  function nothing() {
    // An empty tile
  },
];

interface TileOptions {
  width: number;
  height: number;
  cell: number;
  /** How far along the tiles are with popping up, from 0 to 1. */
  share?: number;
}

/** Quarter circles, half squares and dots, all picked by the name. */
export function drawTiles(
  context: CanvasRenderingContext2D,
  name: string,
  { width, height, cell, share = 1 }: TileOptions,
): void {
  const next = createRandom(hash(name) || 1);
  const pick = <T>(items: T[]): T => items[Math.floor(next() * items.length)];
  const inks = [WHITE, WHITE, WHITE, GREY, SOFT, pick(SPARKS)];
  const columns = Math.ceil(width / cell - 0.01);
  const rows = Math.ceil(height / cell - 0.01);

  context.save();
  context.beginPath();
  context.rect(0, 0, width, height);
  context.clip();
  context.fillStyle = BLACK;
  context.fillRect(0, 0, width, height);

  for (let index = 0; index < columns * rows; index++) {
    const drawShape = pick(SHAPES);
    const turn = Math.floor(next() * 4);
    const color = pick(inks);
    const size = ease(clamp(share * 2 - index / TILES_IN_A_WAVE));
    const x = ((index % columns) + 0.5) * cell;
    const y = (Math.floor(index / columns) + 0.5) * cell;

    context.save();
    context.translate(x, y);
    context.rotate((turn * Math.PI) / 2);
    context.scale(size, size);
    context.fillStyle = color;
    context.beginPath();
    drawShape(context, cell / 2 + BLEED);
    context.fill();
    context.restore();
  }

  context.restore();
}
