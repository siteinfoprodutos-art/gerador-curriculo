import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// Minimal pure Node PNG generator without heavy dependencies
function createPng(width, height, drawFn) {
  const bytesPerPixel = 4;
  const rowSize = width * bytesPerPixel;
  const rawData = Buffer.alloc((rowSize + 1) * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * (rowSize + 1);
    rawData[rowOffset] = 0; // Filter type 0 (None)
    for (let x = 0; x < width; x++) {
      const pixelOffset = rowOffset + 1 + x * bytesPerPixel;
      const [r, g, b, a] = drawFn(x, y, width, height);
      rawData[pixelOffset] = r;
      rawData[pixelOffset + 1] = g;
      rawData[pixelOffset + 2] = b;
      rawData[pixelOffset + 3] = a;
    }
  }

  const compressedData = zlib.deflateSync(rawData);

  // PNG Signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR Chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // Bit depth
  ihdr[9] = 6; // Color type (RGBA)
  ihdr[10] = 0; // Compression
  ihdr[11] = 0; // Filter
  ihdr[12] = 0; // Interlace

  const ihdrChunk = createChunk('IHDR', ihdr);
  const idatChunk = createChunk('IDAT', compressedData);
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function createChunk(type, data) {
  const length = data.length;
  const buffer = Buffer.alloc(4 + 4 + length + 4);
  buffer.writeUInt32BE(length, 0);
  buffer.write(type, 4);
  data.copy(buffer, 8);
  const crc = crc32(buffer.subarray(4, 8 + length));
  buffer.writeUInt32BE(crc >>> 0, 8 + length);
  return buffer;
}

// CRC32 table
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function drawAlIcon(x, y, w, h, isMaskable = false) {
  const nx = x / w;
  const ny = y / h;

  // Background gradient: Indigo (#4f46e5) to Violet (#7c3aed)
  const gradT = (nx + ny) / 2;
  const bgR = Math.round(79 + (124 - 79) * gradT);
  const bgG = Math.round(70 + (58 - 70) * gradT);
  const bgB = Math.round(229 + (237 - 229) * gradT);

  // Rounded square mask for non-maskable icons
  if (!isMaskable) {
    const cornerRadius = 0.22;
    const dx = Math.max(0, Math.abs(nx - 0.5) - (0.5 - cornerRadius));
    const dy = Math.max(0, Math.abs(ny - 0.5) - (0.5 - cornerRadius));
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > cornerRadius) {
      return [0, 0, 0, 0]; // Transparent outside corner
    }
  }

  // Inner card document (from x: 0.18 to 0.82, y: 0.15 to 0.85)
  const cardX1 = isMaskable ? 0.22 : 0.18;
  const cardX2 = isMaskable ? 0.78 : 0.82;
  const cardY1 = isMaskable ? 0.18 : 0.15;
  const cardY2 = isMaskable ? 0.82 : 0.85;

  if (nx >= cardX1 && nx <= cardX2 && ny >= cardY1 && ny <= cardY2) {
    // Card rounded corners
    const cRadius = 0.05;
    const cdx = Math.max(0, Math.abs(nx - (cardX1 + cardX2) / 2) - ((cardX2 - cardX1) / 2 - cRadius));
    const cdy = Math.max(0, Math.abs(ny - (cardY1 + cardY2) / 2) - ((cardY2 - cardY1) / 2 - cRadius));
    if (Math.sqrt(cdx * cdx + cdy * cdy) <= cRadius) {
      // Inner document header bar (Indigo)
      if (ny >= cardY1 + 0.05 && ny <= cardY1 + 0.10 && nx >= cardX1 + 0.06 && nx <= cardX1 + 0.32) {
        return [79, 70, 229, 255];
      }
      // Top subtitle line
      if (ny >= cardY1 + 0.12 && ny <= cardY1 + 0.14 && nx >= cardX1 + 0.06 && nx <= cardX1 + 0.45) {
        return [148, 163, 184, 255];
      }
      // Inner central monogram box (Light Slate)
      const boxY1 = cardY1 + 0.22;
      const boxY2 = cardY2 - 0.18;
      const boxX1 = cardX1 + 0.06;
      const boxX2 = cardX2 - 0.06;
      if (nx >= boxX1 && nx <= boxX2 && ny >= boxY1 && ny <= boxY2) {
        // Draw bold 'A' and 'L' letter shapes inside central box
        const bx = (nx - boxX1) / (boxX2 - boxX1);
        const by = (ny - boxY1) / (boxY2 - boxY1);

        // Letter 'A' on left (bx: 0.15 to 0.50)
        const isA_leftLeg = bx >= 0.16 && bx <= 0.24 && by >= 0.25 && by <= 0.75;
        const isA_rightLeg = bx >= 0.38 && bx <= 0.46 && by >= 0.25 && by <= 0.75;
        const isA_topBar = bx >= 0.16 && bx <= 0.46 && by >= 0.22 && by <= 0.30;
        const isA_midBar = bx >= 0.16 && bx <= 0.46 && by >= 0.48 && by <= 0.56;

        // Letter 'L' on right (bx: 0.54 to 0.85)
        const isL_vert = bx >= 0.54 && bx <= 0.62 && by >= 0.22 && by <= 0.75;
        const isL_horiz = bx >= 0.54 && bx <= 0.84 && by >= 0.67 && by <= 0.75;

        if (isA_leftLeg || isA_rightLeg || isA_topBar || isA_midBar || isL_vert || isL_horiz) {
          return [79, 70, 229, 255]; // Indigo text color
        }

        return [241, 245, 249, 255]; // Slate-100 box background
      }

      // Bottom document lines
      if (ny >= cardY2 - 0.12 && ny <= cardY2 - 0.10 && nx >= cardX1 + 0.06 && nx <= cardX1 + 0.40) {
        return [203, 213, 225, 255];
      }

      return [255, 255, 255, 255]; // White document background
    }
  }

  // Base background
  return [bgR, bgG, bgB, 255];
}

const iconsDir = path.resolve(process.cwd(), 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate 192x192
console.log('Generating icon-192x192.png...');
const icon192 = createPng(192, 192, (x, y, w, h) => drawAlIcon(x, y, w, h, false));
fs.writeFileSync(path.join(iconsDir, 'icon-192x192.png'), icon192);

// Generate 512x512
console.log('Generating icon-512x512.png...');
const icon512 = createPng(512, 512, (x, y, w, h) => drawAlIcon(x, y, w, h, false));
fs.writeFileSync(path.join(iconsDir, 'icon-512x512.png'), icon512);

// Generate 512x512 maskable
console.log('Generating icon-maskable-512x512.png...');
const iconMaskable = createPng(512, 512, (x, y, w, h) => drawAlIcon(x, y, w, h, true));
fs.writeFileSync(path.join(iconsDir, 'icon-maskable-512x512.png'), iconMaskable);

// Generate apple-touch-icon 180x180
console.log('Generating apple-touch-icon.png...');
const appleIcon = createPng(180, 180, (x, y, w, h) => drawAlIcon(x, y, w, h, false));
fs.writeFileSync(path.join(iconsDir, 'apple-touch-icon.png'), appleIcon);
fs.writeFileSync(path.join(process.cwd(), 'public', 'apple-touch-icon.png'), appleIcon);

// Generate favicon 32x32
console.log('Generating favicon.png...');
const favicon = createPng(32, 32, (x, y, w, h) => drawAlIcon(x, y, w, h, false));
fs.writeFileSync(path.join(iconsDir, 'favicon-32x32.png'), favicon);
fs.writeFileSync(path.join(process.cwd(), 'public', 'favicon.png'), favicon);

console.log('All PWA icons generated successfully!');
