"use client";

import { useEffect, useRef } from "react";
import { startArt } from "./art";
import {
  animate,
  prefersStill,
  watchVisible,
  watchWidth,
} from "./canvas/animate";

/** One of the algorithms. It only runs while you can see it. */
export function Art({ art }: { art: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    let draw: ((time: number) => void) | null = null;
    let stopDrawing: (() => void) | null = null;

    const stopWatching = watchVisible(canvas, (isVisible) => {
      stopDrawing?.();
      stopDrawing = null;

      if (!isVisible) {
        return;
      }

      draw ??= startArt(canvas, art);

      if (!prefersStill()) {
        stopDrawing = animate((_, time) => draw?.(time));
      }
    });
    const stopMeasuring = watchWidth(canvas, () => {
      if (draw) {
        draw = startArt(canvas, art);
      }
    });

    return () => {
      stopDrawing?.();
      stopWatching();
      stopMeasuring();
    };
  }, [art]);

  return <canvas ref={ref} aria-hidden="true" />;
}
