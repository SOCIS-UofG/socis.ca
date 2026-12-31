"use client";

import { Art } from "../Art";
import { ART_COUNT } from "../picture";

interface ArtPickerProps {
  picked: number | null;
  onPick: (art: number) => void;
}

export function ArtPicker({ picked, onPick }: ArtPickerProps) {
  return (
    <div className="row arts" role="group" aria-label="Poster">
      {Array.from({ length: ART_COUNT }, (_, art) => (
        <button
          key={art}
          type="button"
          aria-label={`Poster ${art + 1}`}
          title={`Poster ${art + 1}`}
          aria-pressed={art === picked}
          onClick={() => onPick(art)}
        >
          <Art art={art} />
        </button>
      ))}
    </div>
  );
}
