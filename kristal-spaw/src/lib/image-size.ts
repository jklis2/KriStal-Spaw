import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface ImageSize {
  width: number;
  height: number;
}

function webpSize(file: Buffer): ImageSize {
  const chunk = file.toString("latin1", 12, 16);
  if (chunk === "VP8X") return { width: file.readUIntLE(24, 3) + 1, height: file.readUIntLE(27, 3) + 1 };
  if (chunk === "VP8L") {
    const bits = file.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return { width: file.readUInt16LE(26) & 0x3fff, height: file.readUInt16LE(28) & 0x3fff };
}

function jpegSize(file: Buffer): ImageSize {
  let offset = 2;
  while (offset + 9 < file.length) {
    const marker = file[offset + 1];
    // SOF0–SOF15 carry the frame size; C4, C8 and CC are other segment types.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: file.readUInt16BE(offset + 5), width: file.readUInt16BE(offset + 7) };
    }
    offset += 2 + file.readUInt16BE(offset + 2);
  }
  throw new Error("JPEG without a frame header");
}

/** Reads dimensions from the header, so new gallery photos need no manual sizes. */
export function parseImageSize(file: Buffer): ImageSize {
  if (file.toString("latin1", 8, 12) === "WEBP") return webpSize(file);
  if (file.readUInt16BE(0) === 0xffd8) return jpegSize(file);
  throw new Error("Unsupported image format");
}

/** Server only: called while the gallery page is prerendered. */
export function publicImageSize(src: string): ImageSize {
  return parseImageSize(readFileSync(join(process.cwd(), "public", src)));
}
