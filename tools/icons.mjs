// Custom minimalist stepped-abatement curve icon for nz-working-families (#f5f3ec on #245343).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.045;
  const dotR = n * 0.058;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Flat entitlement plateau -> 27% abatement slope -> baseline axis
      const d1 = distToSegment(u, v, n * 0.18, n * 0.30, n * 0.44, n * 0.30);
      const d2 = distToSegment(u, v, n * 0.44, n * 0.30, n * 0.78, n * 0.72);
      const dBar = distToSegment(u, v, n * 0.18, n * 0.78, n * 0.82, n * 0.78);
      // Small minimalist roof gable above plateau
      const r1 = distToSegment(u, v, n * 0.22, n * 0.56, n * 0.31, n * 0.47);
      const r2 = distToSegment(u, v, n * 0.31, n * 0.47, n * 0.40, n * 0.56);
      const dot = Math.hypot(u - n * 0.44, v - n * 0.30);
      const isLine = Math.min(d1, d2, dBar, r1, r2) < stroke;
      const isDot = dot < dotR;
      const color = isDot ? 0xd4a23f : isLine ? 0xf5f3ec : 0x245343;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
