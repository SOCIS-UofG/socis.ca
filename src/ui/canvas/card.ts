import { BLACK, WHITE } from "../colors";
import LOGO from "../logo.json";
import { fit, getFontFamily } from "./fit";
import { drawTiles } from "./tiles";

export interface CardContent {
  name: string;
  note: string;
  photo?: HTMLImageElement | null;
  /** How far along the tiles are with popping up, from 0 to 1. */
  share?: number;
}

const COLUMNS = 8;
const PHOTO_COLUMNS = 3;
const ART_SHARE = 0.7;
const SMALLEST_TEXT = 8;

function fitText(
  context: CanvasRenderingContext2D,
  text: string,
  { size, width }: { size: number; width: number },
): void {
  let current = size;

  do {
    current--;
    context.font = `900 ${current}px ${getFontFamily()}`;
  } while (current > SMALLEST_TEXT && context.measureText(text).width > width);
}

function drawLogo(
  context: CanvasRenderingContext2D,
  { right, middle, height }: { right: number; middle: number; height: number },
): void {
  const [left, top, wide, tall] = LOGO.box;
  const scale = height / tall;

  context.save();
  context.translate(right - wide * scale, middle - height / 2);
  context.scale(scale, scale);
  context.translate(-left, -top);
  context.fill(new Path2D(LOGO.path), "evenodd");
  context.restore();
}

/** Cuts the photo so it fills the box without getting stretched. */
function drawPhoto(
  context: CanvasRenderingContext2D,
  photo: HTMLImageElement,
  box: { x: number; width: number; height: number },
): void {
  const scale = Math.max(
    box.width / photo.naturalWidth,
    box.height / photo.naturalHeight,
  );
  const width = box.width / scale;
  const height = box.height / scale;

  context.drawImage(
    photo,
    (photo.naturalWidth - width) / 2,
    (photo.naturalHeight - height) / 2,
    width,
    height,
    box.x,
    0,
    box.width,
    box.height,
  );
}

export function drawCard(
  canvas: HTMLCanvasElement,
  { name, note, photo, share = 1 }: CardContent,
): void {
  const { context, width, height } = fit(canvas);
  const cell = width / COLUMNS;
  const rows = Math.floor((height * ART_SHARE) / cell);
  // Whole pixels, or there's a thin grey line under the tiles
  const artHeight = Math.floor(rows * cell);
  const label = name.trim() || "Your name";
  const pad = width * 0.05;
  const middle = artHeight + (height - artHeight) / 2;
  const noteSize = Math.max(height * 0.05, 13);
  const logoHeight = (height - artHeight) * 0.56;

  drawTiles(context, label, { width, height: artHeight, cell, share });

  if (photo) {
    const photoWidth = cell * PHOTO_COLUMNS;

    drawPhoto(context, photo, {
      x: width - photoWidth,
      width: photoWidth,
      height: artHeight,
    });
  }

  context.fillStyle = WHITE;
  context.fillRect(0, artHeight, width, height);
  context.fillStyle = BLACK;
  context.textBaseline = "middle";
  fitText(context, label, { size: height * 0.13, width: width * 0.68 });
  context.fillText(label, pad, middle - noteSize * 0.65);
  context.font = `600 ${noteSize}px ${getFontFamily()}`;
  context.fillText(note, pad, middle + height * 0.055 + noteSize * 0.25);
  drawLogo(context, { right: width - pad, middle, height: logoHeight });
}
