export interface Surface {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  ratio: number;
}

const MAX_RATIO = 2;

/** Gives the canvas as many pixels as it takes up on the screen. */
export function fit(canvas: HTMLCanvasElement): Surface {
  const ratio = Math.min(window.devicePixelRatio, MAX_RATIO);
  const { clientWidth: width, clientHeight: height } = canvas;
  const context = canvas.getContext("2d")!;

  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  return { context, width, height, ratio };
}

/** The name the browser knows our font by. */
export function getFontFamily(): string {
  return getComputedStyle(document.body).fontFamily;
}
