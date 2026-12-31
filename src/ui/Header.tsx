"use client";

import {
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { animate, watchVisible, watchWidth } from "./canvas/animate";
import { createSlices, type Slices } from "./canvas/slices";
import { type SortName, SORTS } from "./canvas/sorts";
import { getWordFont } from "./canvas/word";
import { Chips } from "./forms/Chips";

interface HeaderProps {
  /** The huge word. */
  word: string;
  /** The line under it. */
  children: string;
  tools?: ReactNode;
  /** Shows the buttons that pick how the word gets sorted. */
  hasSorts?: boolean;
}

const SORT_NAMES = Object.keys(SORTS) as SortName[];

export function Header({
  word,
  children,
  tools,
  hasSorts = false,
}: HeaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slicesRef = useRef<Slices | null>(null);
  const [sort, setSort] = useState<SortName>("Quicksort");

  useEffect(() => {
    const canvas = canvasRef.current!;
    const cleanUps: (() => void)[] = [];
    let isGone = false;
    let stopDrawing: (() => void) | null = null;

    const start = (): void => {
      if (isGone) {
        return;
      }

      const slices = createSlices(canvas, word);

      slicesRef.current = slices;
      slices.draw(0, performance.now() / 1000);
      canvas.dataset.live = "";
      cleanUps.push(
        watchWidth(canvas, slices.resize),
        watchVisible(canvas, (isVisible) => {
          stopDrawing?.();
          stopDrawing = isVisible ? animate(slices.draw) : null;
        }),
      );
    };

    document.fonts.load(getWordFont(), word).then(start, start);

    return () => {
      isGone = true;
      stopDrawing?.();
      cleanUps.forEach((cleanUp) => cleanUp());
    };
  }, [word]);

  const pushStrips = ({ nativeEvent }: PointerEvent): void => {
    slicesRef.current?.push(nativeEvent.offsetX);
  };

  const pickSort = (name: SortName): void => {
    setSort(name);
    slicesRef.current?.mixUp(name);
  };

  return (
    <header className="header">
      <canvas
        ref={canvasRef}
        className="slices"
        role="img"
        aria-label={word}
        onPointerMove={pushStrips}
      />
      <div className="under">
        <h1>{children}</h1>
        {(tools || hasSorts) && (
          <div className="row tools">
            {hasSorts && (
              <>
                <Chips
                  label="How to sort the word"
                  options={SORT_NAMES}
                  picked={sort}
                  onPick={pickSort}
                />
                <button
                  type="button"
                  className="chip"
                  onClick={() => slicesRef.current?.mixUp()}
                >
                  Shuffle it
                </button>
              </>
            )}
            {tools}
          </div>
        )}
      </div>
    </header>
  );
}
