import { hash } from "./math";

/** How many algorithms there are to pick from in `art/index.ts`. */
export const ART_COUNT = 9;

const ART_PREFIX = "poster:";
const PHOTO_HOST = ".public.blob.vercel-storage.com";

export interface Picture {
  art: number;
  photo?: string;
}

export function isUpload(image: string): boolean {
  try {
    const { protocol, hostname } = new URL(image);

    return protocol === "https:" && hostname.endsWith(PHOTO_HOST);
  } catch {
    return false;
  }
}

/** What gets saved when somebody picks one of the algorithms. */
export function toArtImage(art: number): string {
  return `${ART_PREFIX}${art}`;
}

/** An uploaded photo, the algorithm that was picked, or one that goes with the id. */
export function readPicture(image: string, id: string): Picture {
  if (isUpload(image)) {
    return { art: hash(id) % ART_COUNT, photo: image };
  }

  const picked = Number(image.slice(ART_PREFIX.length));
  const isPicked =
    image.startsWith(ART_PREFIX) &&
    Number.isInteger(picked) &&
    picked >= 0 &&
    picked < ART_COUNT;

  return { art: isPicked ? picked : hash(id) % ART_COUNT };
}
