"use client";

import { useEffect, useRef } from "react";
import { watchWidth } from "./canvas/animate";
import { fit } from "./canvas/fit";
import { drawTiles } from "./canvas/tiles";

const COLUMNS = 4;

/** Tiles that are picked by a name. */
export function Pattern({ name }: { name: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;

    const draw = (): void => {
      const { context, width, height } = fit(canvas);

      drawTiles(context, name, { width, height, cell: width / COLUMNS });
    };

    draw();

    return watchWidth(canvas, draw);
  }, [name]);

  return <canvas ref={ref} aria-hidden="true" />;
}
