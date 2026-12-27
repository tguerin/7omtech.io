import { roomFiles } from "./layout";

/** Kept, so that the browser hands the same pictures to three.js without asking for them again. */
const pictures: HTMLImageElement[] = [];

/**
 * Downloads the pictures of the room while its code is still on the way, instead of after it.
 * `onProgress` gets the share that has arrived, from 0 to 1.
 */
export function fetchRoom(onProgress: (share: number) => void) {
  let arrived = 0;
  const count = () => onProgress(++arrived / roomFiles.length);
  if (!pictures.length)
    for (const src of roomFiles) {
      const picture = new Image();
      // As three.js asks for them: another mode would be another download.
      picture.crossOrigin = "anonymous";
      // The code is what everything else waits for.
      picture.fetchPriority = "low";
      picture.src = src;
      pictures.push(picture);
    }
  for (const picture of pictures) {
    if (picture.complete) count();
    else {
      picture.addEventListener("load", count, { once: true });
      picture.addEventListener("error", count, { once: true });
    }
  }
}
