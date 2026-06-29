import { deflateSync } from "node:zlib";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const iconDir = resolve(rootDir, "public/icons");
const sizes = [16, 32, 48, 128];
const crcTable = createCrcTable();

await mkdir(iconDir, { recursive: true });

for (const size of sizes) {
  await writeFile(resolve(iconDir, `icon-${size}.png`), encodePng(size, size, renderIcon(size)));
}

function renderIcon(size: number): Uint8Array {
  const pixels = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const pointX = ((x + 0.5) / size) * 128;
      const pointY = ((y + 0.5) / size) * 128;
      const color = renderPoint(pointX, pointY);
      const offset = (y * size + x) * 4;

      pixels[offset] = color.r;
      pixels[offset + 1] = color.g;
      pixels[offset + 2] = color.b;
      pixels[offset + 3] = color.a;
    }
  }

  return pixels;
}

function renderPoint(x: number, y: number): Rgba {
  let color = transparent();
  const baseCoverage = roundedRectCoverage(x, y, 8, 8, 112, 112, 24, 1.5);

  if (baseCoverage > 0) {
    const t = clamp((x + y - 38) / 176, 0, 1);
    color = blend(color, { ...mix({ r: 31, g: 143, b: 255, a: 255 }, { r: 0, g: 95, b: 184, a: 255 }, t), a: Math.round(255 * baseCoverage) });
  }

  color = blend(color, {
    r: 255,
    g: 255,
    b: 255,
    a: Math.round(46 * roundedRectCoverage(x, y, 20, 24, 88, 80, 13, 1.25))
  });

  color = drawStroke(color, x, y, [
    [44, 40],
    [44, 69],
    [44, 88],
    [63, 88],
    [67, 88]
  ], 8, { r: 255, g: 255, b: 255, a: 255 });

  color = drawCircle(color, x, y, 44, 40, 9, { r: 255, g: 255, b: 255, a: 255 });
  color = drawCircle(color, x, y, 44, 88, 9, { r: 255, g: 255, b: 255, a: 255 });
  color = drawCircle(color, x, y, 76, 88, 9, { r: 255, g: 255, b: 255, a: 255 });
  color = drawStroke(color, x, y, [[61, 64], [94, 64]], 8, { r: 216, g: 239, b: 255, a: 255 });
  color = drawStroke(color, x, y, [[79, 42], [100, 64], [79, 86]], 8, {
    r: 255,
    g: 255,
    b: 255,
    a: 255
  });

  return color;
}

function drawCircle(base: Rgba, x: number, y: number, cx: number, cy: number, radius: number, color: Rgba): Rgba {
  const distance = Math.hypot(x - cx, y - cy);
  const coverage = smoothCoverage(radius - distance, 1.25);
  return blend(base, { ...color, a: Math.round(color.a * coverage) });
}

function drawStroke(base: Rgba, x: number, y: number, points: number[][], width: number, color: Rgba): Rgba {
  let nearest = Number.POSITIVE_INFINITY;

  for (let index = 0; index < points.length - 1; index += 1) {
    const [x1, y1] = points[index];
    const [x2, y2] = points[index + 1];
    nearest = Math.min(nearest, distanceToSegment(x, y, x1, y1, x2, y2));
  }

  const coverage = smoothCoverage(width / 2 - nearest, 1.1);
  return blend(base, { ...color, a: Math.round(color.a * coverage) });
}

function roundedRectCoverage(
  x: number,
  y: number,
  rectX: number,
  rectY: number,
  width: number,
  height: number,
  radius: number,
  feather: number
): number {
  const qx = Math.abs(x - (rectX + width / 2)) - (width / 2 - radius);
  const qy = Math.abs(y - (rectY + height / 2)) - (height / 2 - radius);
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  const distance = outside + inside - radius;
  return smoothCoverage(-distance, feather);
}

function distanceToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengthSquared = dx * dx + dy * dy;
  const t = lengthSquared === 0 ? 0 : clamp(((px - x1) * dx + (py - y1) * dy) / lengthSquared, 0, 1);
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function smoothCoverage(value: number, feather: number): number {
  return clamp(value / feather + 0.5, 0, 1);
}

function blend(bottom: Rgba, top: Rgba): Rgba {
  const topAlpha = top.a / 255;
  const bottomAlpha = bottom.a / 255;
  const outAlpha = topAlpha + bottomAlpha * (1 - topAlpha);

  if (outAlpha === 0) {
    return transparent();
  }

  return {
    r: Math.round((top.r * topAlpha + bottom.r * bottomAlpha * (1 - topAlpha)) / outAlpha),
    g: Math.round((top.g * topAlpha + bottom.g * bottomAlpha * (1 - topAlpha)) / outAlpha),
    b: Math.round((top.b * topAlpha + bottom.b * bottomAlpha * (1 - topAlpha)) / outAlpha),
    a: Math.round(outAlpha * 255)
  };
}

function mix(start: Rgba, end: Rgba, t: number): Rgba {
  return {
    r: Math.round(start.r + (end.r - start.r) * t),
    g: Math.round(start.g + (end.g - start.g) * t),
    b: Math.round(start.b + (end.b - start.b) * t),
    a: Math.round(start.a + (end.a - start.a) * t)
  };
}

function transparent(): Rgba {
  return { r: 0, g: 0, b: 0, a: 0 };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function encodePng(width: number, height: number, pixels: Uint8Array): Buffer {
  const raw = Buffer.alloc((width * 4 + 1) * height);

  for (let y = 0; y < height; y += 1) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0;
    Buffer.from(pixels.subarray(y * width * 4, (y + 1) * width * 4)).copy(raw, rowStart + 1);
  }

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", Buffer.concat([uint32(width), uint32(height), Buffer.from([8, 6, 0, 0, 0])])),
    pngChunk("IDAT", deflateSync(raw)),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

function pngChunk(type: string, data: Buffer): Buffer {
  const typeBuffer = Buffer.from(type, "ascii");
  return Buffer.concat([uint32(data.length), typeBuffer, data, uint32(crc32(Buffer.concat([typeBuffer, data])))]);
}

function uint32(value: number): Buffer {
  const buffer = Buffer.alloc(4);
  buffer.writeUInt32BE(value >>> 0);
  return buffer;
}

function createCrcTable(): Uint32Array {
  return new Uint32Array(256).map((_, index) => {
    let value = index;

    for (let bit = 0; bit < 8; bit += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }

    return value >>> 0;
  });
}

function crc32(buffer: Buffer): number {
  let crc = 0xffffffff;

  for (const byte of buffer) {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }

  return (crc ^ 0xffffffff) >>> 0;
}
