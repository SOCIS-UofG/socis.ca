"use client";

import { type ChangeEvent, useState } from "react";
import { shrinkPhoto } from "./shrinkPhoto";

export interface PickedPhoto {
  file: File;
  url: string;
}

interface PhotoButtonProps {
  children: string;
  onPick: (photo: PickedPhoto) => void;
}

export function PhotoButton({ children, onPick }: PhotoButtonProps) {
  const [hasFailed, setHasFailed] = useState(false);

  const handleChange = async ({
    target,
  }: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const chosen = target.files?.[0];

    target.value = "";

    if (!chosen) {
      return;
    }

    try {
      const file = await shrinkPhoto(chosen);

      setHasFailed(false);
      onPick({ file, url: URL.createObjectURL(file) });
    } catch {
      setHasFailed(true);
    }
  };

  return (
    <label className="button plain upload">
      {hasFailed ? "Can't read that one" : children}
      <input
        className="hidden"
        type="file"
        accept="image/*"
        onChange={handleChange}
      />
    </label>
  );
}
