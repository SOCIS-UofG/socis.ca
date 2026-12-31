import { fit } from "../canvas/fit";
import { bubbles } from "./bubbles";
import { bubbleSort } from "./bubbleSort";
import { flock } from "./flock";
import { flow } from "./flow";
import { life } from "./life";
import { maze } from "./maze";
import { rule30 } from "./rule30";
import { truchet } from "./truchet";
import { type Art } from "./types";
import { waves } from "./waves";

/** Every poster is a real algorithm that keeps on running. The order matters, events save the number. */
const ARTS: Art[] = [
  flock,
  life,
  flow,
  maze,
  bubbles,
  waves,
  rule30,
  truchet,
  bubbleSort,
];

const WARM_UP_FRAMES = 90;
const FRAMES_PER_SECOND = 60;
const DRAW_NOTHING = (): void => undefined;

/** Starts one of them, already a bit into it. */
export function startArt(
  canvas: HTMLCanvasElement,
  art: number,
): (time: number) => void {
  // It starts again once the page has given it a size
  if (!canvas.clientWidth || !canvas.clientHeight) {
    return DRAW_NOTHING;
  }

  const draw = ARTS[art % ARTS.length](fit(canvas));

  for (let frame = 0; frame < WARM_UP_FRAMES; frame++) {
    draw(frame / FRAMES_PER_SECOND);
  }

  return draw;
}
