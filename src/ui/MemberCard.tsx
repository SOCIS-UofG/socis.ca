"use client";

import { useEffect, useRef, useState } from "react";
import { animate, prefersStill, watchWidth } from "./canvas/animate";
import { drawCard } from "./canvas/card";

interface MemberCardProps {
  name: string;
  note?: string;
  photo?: string;
  /** The big one that hangs a bit crooked. */
  isPass?: boolean;
}

const DRAW_SECONDS = 0.7;

function usePhoto(source?: string): HTMLImageElement | null {
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!source) {
      return;
    }

    const image = new Image();

    image.onload = () => setPhoto(image);
    image.src = source;

    return () => {
      image.onload = null;
      setPhoto(null);
    };
  }, [source]);

  return photo;
}

/** Everybody's card is drawn from their own name. */
export function MemberCard({
  name,
  note = "SOCIS member",
  photo: source,
  isPass = false,
}: MemberCardProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const photo = usePhoto(source);

  useEffect(() => {
    const canvas = ref.current!;
    const content = { name, note, photo };
    const isStill = !isPass || prefersStill();
    let stop = (): void => undefined;
    let elapsed = 0;

    const drawWhole = (): void => drawCard(canvas, content);

    const drawNext = (seconds: number): void => {
      elapsed += seconds;

      const share = Math.min(elapsed / DRAW_SECONDS, 1);

      drawCard(canvas, { ...content, share });

      if (share === 1) {
        stop();
      }
    };

    drawWhole();
    document.fonts.ready.then(drawWhole, drawWhole);

    if (!isStill) {
      stop = animate(drawNext);
    }

    const stopMeasuring = watchWidth(canvas, drawWhole);

    return () => {
      stop();
      stopMeasuring();
    };
  }, [name, note, photo, isPass]);

  return (
    <canvas
      ref={ref}
      className={isPass ? "pass" : "member"}
      role="img"
      aria-label={`${name || "Your name"}, ${note}`}
    />
  );
}
