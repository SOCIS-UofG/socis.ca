import { BLACK, WHITE } from "../colors";
import { mix } from "../math";
import { type Art, fill } from "./types";

interface Tile {
  turn: number;
  shown: number;
}

const CELL = 54;
const TURN_CHANCE = 0.12;

function drawTile(context: CanvasRenderingContext2D): void {
  const half = CELL / 2;

  context.beginPath();
  context.arc(-half, -half, half, 0, Math.PI / 2);
  context.stroke();
  context.beginPath();
  context.arc(half, half, half, Math.PI, Math.PI * 1.5);
  context.stroke();
}

/** One tile, turned at random, always joins up. */
export const truchet: Art = (surface) => {
  const { context, width, height } = surface;
  const columns = Math.ceil(width / CELL);
  const rows = Math.ceil(height / CELL);
  const tiles: Tile[] = Array.from({ length: columns * rows }, () => ({
    turn: Math.floor(Math.random() * 2),
    shown: 0,
  }));

  return () => {
    if (Math.random() < TURN_CHANCE) {
      tiles[Math.floor(Math.random() * tiles.length)].turn++;
    }

    fill(surface, BLACK);
    context.strokeStyle = WHITE;
    context.lineWidth = CELL * 0.3;
    tiles.forEach((tile, index) => {
      const x = ((index % columns) + 0.5) * CELL;
      const y = (Math.floor(index / columns) + 0.5) * CELL;

      tile.shown = mix(tile.shown, tile.turn, 0.12);
      context.save();
      context.translate(x, y);
      context.rotate((tile.shown * Math.PI) / 2);
      drawTile(context);
      context.restore();
    });
  };
};
