import Image from "next/image";
import { type ReactNode } from "react";
import { BLACK, GREY, WHITE } from "./colors";
import LOGO from "./logo.json";

interface GoodsProps {
  name: string;
  image: string | null;
}

interface Paint {
  cloth: string;
  print: string;
}

type Drawing = (paint: Paint) => ReactNode;

const DARK_CLOTH = "#3b3b42";
const IMAGE_HOST = "files.stripe.com";

function Print({
  x,
  top,
  width,
  color,
}: {
  x: number;
  top: number;
  width: number;
  color: string;
}) {
  const [left, start, wide] = LOGO.box;
  const scale = width / wide;

  return (
    <path
      d={LOGO.path}
      fill={color}
      fillRule="evenodd"
      transform={`translate(${x - width / 2} ${top}) scale(${scale}) translate(${-left} ${-start})`}
    />
  );
}

const drawHoodie: Drawing = ({ cloth, print }) => (
  <>
    <path
      d="M118 34L62 56L14 236L54 250L78 158L74 296H226L222 158L246 250L286 236L238 56L182 34C170 54 130 54 118 34Z"
      fill={cloth}
    />
    <path
      d="M182 34L238 56L226 296H190C204 220 204 120 182 34Z"
      opacity=".12"
    />
    <path
      d="M108 34C112 4 188 4 192 34C186 62 168 76 150 78C132 76 114 62 108 34Z"
      fill={cloth}
    />
    <path
      d="M122 36C128 18 172 18 178 36C172 56 162 66 150 67C138 66 128 56 122 36Z"
      opacity=".55"
    />
    <path d="M104 224H196L208 270H92Z" fill={GREY} opacity=".25" />
    <Print x={150} top={122} width={64} color={print} />
  </>
);

const drawTee: Drawing = ({ cloth, print }) => (
  <>
    <path
      d="M118 34L62 54L12 136L58 164L76 138L74 296H226L224 138L242 164L288 136L238 54L182 34C170 54 130 54 118 34Z"
      fill={cloth}
    />
    <path d="M182 34L238 54L226 296H190C204 220 204 120 182 34Z" opacity=".1" />
    <path
      d="M118 34C126 58 174 58 182 34"
      fill="none"
      stroke={BLACK}
      strokeOpacity=".25"
      strokeWidth="7"
    />
    <Print x={150} top={98} width={70} color={print} />
  </>
);

const drawTote: Drawing = ({ cloth, print }) => (
  <>
    <path
      d="M108 112V66C108 14 192 14 192 66V112"
      fill="none"
      stroke={cloth}
      strokeWidth="13"
    />
    <path d="M62 104H238L252 296H48Z" fill={cloth} />
    <path d="M206 104H238L252 296H212Z" opacity=".14" />
    <Print x={146} top={152} width={84} color={print} />
  </>
);

/** For stickers, mugs and anything else we don't have a drawing for. */
const drawSticker: Drawing = () => (
  <g transform="rotate(-7 150 170)">
    <rect x="34" y="66" width="232" height="188" rx="34" fill={WHITE} />
    <path
      d="M58 80H242A14 14 0 0 1 252 94V194L200 240H62A14 14 0 0 1 48 226V94A14 14 0 0 1 58 80Z"
      fill={BLACK}
    />
    <path
      d="M252 194L200 240C204 222 200 208 196 200C214 204 234 202 252 194Z"
      fill={GREY}
    />
    <Print x={144} top={112} width={76} color={WHITE} />
  </g>
);

const DRAWINGS: [RegExp, Drawing][] = [
  [/hood|sweat|crew/i, drawHoodie],
  [/tee|shirt/i, drawTee],
  [/tote|bag/i, drawTote],
];

function findDrawing(name: string): Drawing {
  return DRAWINGS.find(([pattern]) => pattern.test(name))?.[1] ?? drawSticker;
}

function isStripeImage(image: string | null): image is string {
  return image?.startsWith(`https://${IMAGE_HOST}/`) ?? false;
}

/** The photo from Stripe, or a drawing when it doesn't have one. */
export function Goods({ name, image }: GoodsProps) {
  const isWhite = /white/i.test(name);
  const paint = isWhite
    ? { cloth: WHITE, print: BLACK }
    : { cloth: DARK_CLOTH, print: WHITE };

  return (
    <div className="goods">
      {isStripeImage(image) ? (
        <Image src={image} alt="" fill sizes="(max-width: 820px) 50vw, 33vw" />
      ) : (
        <svg viewBox="0 0 300 310" aria-hidden="true">
          {findDrawing(name)(paint)}
        </svg>
      )}
    </div>
  );
}
