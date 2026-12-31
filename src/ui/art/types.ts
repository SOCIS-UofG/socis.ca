import { type Surface } from "../canvas/fit";

/** Sets a poster up and gives back what draws the next frame. */
export type Art = (surface: Surface) => (time: number) => void;

export function fill({ context, width, height }: Surface, color: string): void {
  context.fillStyle = color;
  context.fillRect(0, 0, width, height);
}
