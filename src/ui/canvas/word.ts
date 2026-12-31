import { clamp } from "../math";
import { getFontFamily, type Surface } from "./fit";

/** The links at the top of the page sit in this part. */
export const NAV_HEIGHT = 88;

const MARGIN = 20;
const FONT_SIZE = 200;
const STRETCHES: CanvasFontStretch[] = [
  "ultra-condensed",
  "extra-condensed",
  "condensed",
  "semi-condensed",
  "normal",
  "semi-expanded",
  "expanded",
  "extra-expanded",
  "ultra-expanded",
];

interface Bounds {
  left: number;
  top: number;
  wide: number;
  tall: number;
}

interface Fit {
  stretch: CanvasFontStretch;
  bounds: Bounds;
}

export function getWordFont(): string {
  return `900 ${FONT_SIZE}px ${getFontFamily()}`;
}

function measure(context: CanvasRenderingContext2D, text: string): Bounds {
  const {
    actualBoundingBoxLeft: left,
    actualBoundingBoxRight: right,
    actualBoundingBoxAscent: top,
    actualBoundingBoxDescent: bottom,
  } = context.measureText(text);

  return { left, top, wide: left + right, tall: top + bottom };
}

/** The width of the font that has to be bent the least to fill the space. */
function pickStretch(
  context: CanvasRenderingContext2D,
  text: string,
  shape: number,
): Fit {
  const options = STRETCHES.map((stretch) => {
    context.fontStretch = stretch;

    return { stretch, bounds: measure(context, text) };
  });

  const getBend = ({ bounds }: Fit): number => {
    return Math.abs(Math.log(bounds.wide / bounds.tall / shape));
  };

  return options.reduce((best, option) =>
    getBend(option) < getBend(best) ? option : best,
  );
}

/** A word on its own picture, stretched so it fills all of the space. */
export function drawWord(
  { width, height, ratio }: Surface,
  text: string,
  colors: { ground: string; ink: string },
): HTMLCanvasElement {
  const picture = document.createElement("canvas");

  picture.width = Math.round(width * ratio);
  picture.height = Math.round(height * ratio);

  const context = picture.getContext("2d")!;

  context.scale(ratio, ratio);
  context.fillStyle = colors.ground;
  context.fillRect(0, 0, width, height);
  context.fillStyle = colors.ink;
  context.font = getWordFont();
  context.textBaseline = "alphabetic";

  const side = clamp(width * 0.026, 16, 40);
  const room = {
    width: width - side * 2,
    height: height - NAV_HEIGHT - MARGIN * 2,
  };
  const { stretch, bounds } = pickStretch(
    context,
    text,
    room.width / room.height,
  );

  context.fontStretch = stretch;
  context.translate(side, NAV_HEIGHT + MARGIN * 0.8);
  context.scale(room.width / bounds.wide, room.height / bounds.tall);
  context.fillText(text, bounds.left, bounds.top);

  return picture;
}
