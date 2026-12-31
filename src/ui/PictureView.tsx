import Image from "next/image";
import { Art } from "./Art";
import { type Picture } from "./picture";

/** The uploaded photo, or the algorithm when there isn't one. */
export function PictureView({ picture }: { picture: Picture }) {
  if (picture.photo) {
    return (
      <Image
        src={picture.photo}
        alt=""
        fill
        sizes="(max-width: 820px) 100vw, 50vw"
      />
    );
  }

  return <Art art={picture.art} />;
}
