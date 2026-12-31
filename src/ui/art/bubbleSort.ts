import { BLACK, GREEN, WHITE } from "../colors";
import { mix, shuffle } from "../math";
import { type Art, fill } from "./types";

const BAR_WIDTH = 22;
const FEWEST_BARS = 12;
const STEPS_PER_FRAME = 2;
const RESTS = 3;

/** Bubble sort, over and over. */
export const bubbleSort: Art = (surface) => {
  const { context, width, height } = surface;
  const count = Math.max(Math.floor(width / BAR_WIDTH), FEWEST_BARS);
  const bars = shuffle(Array.from({ length: count }, (_, index) => index));
  const shown = [...bars];
  let place = 0;
  let rounds = 0;

  const isSorted = (): boolean => bars.every((bar, index) => bar === index);

  const step = (): void => {
    if (bars[place] > bars[place + 1]) {
      [bars[place], bars[place + 1]] = [bars[place + 1], bars[place]];
    }

    place = (place + 1) % (count - 1);

    if (place === 0 && isSorted() && rounds++ > RESTS) {
      rounds = 0;
      shuffle(bars);
    }
  };

  return () => {
    for (let index = 0; index < STEPS_PER_FRAME; index++) {
      step();
    }

    fill(surface, BLACK);
    bars.forEach((bar, index) => {
      shown[index] = mix(shown[index], bar, 0.25);

      const tall = ((shown[index] + 2) / (count + 2)) * height * 0.94;
      const x = (index * width) / count + 2;

      context.fillStyle = index === place ? GREEN : WHITE;
      context.fillRect(x, height - tall, width / count - 4, tall);
    });
  };
};
