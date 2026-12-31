const LONGEST_SIDE = 1600;
const QUALITY = 0.85;

/** Phones take huge photos. This makes them small enough to send, and always a JPEG. */
export async function shrinkPhoto(file: File): Promise<File> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(
    LONGEST_SIDE / Math.max(picture.width, picture.height),
    1,
  );
  const canvas = document.createElement("canvas");

  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  canvas
    .getContext("2d")!
    .drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, "image/jpeg", QUALITY);
  });

  if (!blob) {
    throw new Error("The photo couldn't be turned into a JPEG");
  }

  return new File([blob], "photo.jpg", { type: "image/jpeg" });
}
