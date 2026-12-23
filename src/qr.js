/* QR codes (byte mode, error correction M, versions 1 to 20), written for this app. No text and no drawing on screen here. */
'use strict';
const QR = {
  /* per version: error correction bytes per block, then [blocks, data bytes per block] once or twice (level M) */
  B: [[10, 1, 16], [16, 1, 28], [26, 1, 44], [18, 2, 32], [24, 2, 43], [16, 4, 27], [18, 4, 31], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44], [30, 1, 50, 4, 51], [22, 6, 36, 2, 37], [22, 8, 37, 1, 38], [24, 4, 40, 5, 41], [24, 5, 41, 5, 42], [28, 7, 45, 3, 46], [28, 10, 46, 1, 47], [26, 9, 43, 4, 44], [26, 3, 44, 11, 45], [26, 3, 41, 13, 42]],
  /* centres of the alignment patterns */
  A: [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]],
  mul(a, b) { let r = 0; for (; b; b >>= 1) { if (b & 1) r ^= a; a = a << 1 ^ (a & 128 ? 0x11d : 0); } return r; },
  ecc(data, n) { /* remainder of the division by the generator polynomial */
    let g = [1], x = 1; for (let i = 0; i < n; i++) { const q = [...g, 0]; g.forEach((v, j) => { q[j + 1] ^= QR.mul(v, x); }); g = q; x = QR.mul(x, 2); }
    const r = [...data, ...new Array(n).fill(0)]; for (let i = 0; i < data.length; i++) { const f = r[i]; if (f) g.forEach((v, j) => { r[i + j] ^= QR.mul(v, f); }); } return r.slice(data.length);
  },
  bch(v, poly, len) { let r = v << len; const top = 31 - Math.clz32(poly); for (let i = 31 - Math.clz32(r); r && i >= top; i = 31 - Math.clz32(r)) r ^= poly << (i - top); return v << len | r; },
  /* returns a square of true (dark) and false */
  make(text) {
    const bytes = [...new TextEncoder().encode(text)], room = b => { let s = 0; for (let i = 1; i < b.length; i += 2) s += b[i] * b[i + 1]; return s; };
    let ver = 1; while (ver <= 20 && 4 + (ver < 10 ? 8 : 16) + 8 * bytes.length > 8 * room(QR.B[ver - 1])) ver++; if (ver > 20) throw new Error('too long for a QR code');
    const blk = QR.B[ver - 1], cap = room(blk), bits = [], put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >> i & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => put(b, 8)); put(0, Math.min(4, 8 * cap - bits.length)); while (bits.length % 8) bits.push(0);
    const all = []; for (let i = 0; i < bits.length; i += 8) all.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 0xec; all.length < cap; p ^= 0xec ^ 0x11) all.push(p);
    const D = [], C = []; let at = 0; for (let i = 1; i < blk.length; i += 2) for (let k = 0; k < blk[i]; k++) { const d = all.slice(at, at += blk[i + 1]); D.push(d); C.push(QR.ecc(d, blk[0])); }
    const out = []; for (const S of [D, C]) for (let i = 0; i < Math.max(...S.map(d => d.length)); i++) for (const d of S) if (i < d.length) out.push(d[i]);
    const n = 17 + 4 * ver, m = Array.from({ length: n }, () => new Array(n).fill(null)), set = (r, c, v) => { if (r >= 0 && c >= 0 && r < n && c < n) m[r][c] = !!v; };
    for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) { const e = Math.max(Math.abs(i - 3), Math.abs(j - 3)); set(r + i, c + j, e < 2 || e === 3); }
    const al = QR.A[ver - 1]; for (const r of al) for (const c of al) if (m[r][c] === null) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) set(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);
    for (let i = 8; i < n - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const format = (M, k) => { const f = QR.bch(k, 0x537, 10) ^ 0x5412; for (let i = 0; i < 15; i++) { const b = !!(f >> i & 1); if (i < 6) M[i][8] = b; else if (i < 8) M[i + 1][8] = b; else M[n - 15 + i][8] = b; if (i < 8) M[8][n - 1 - i] = b; else if (i < 9) M[8][7] = b; else M[8][14 - i] = b; } M[n - 8][8] = true; };
    format(m, 0); if (ver > 6) { const f = QR.bch(ver, 0x1f25, 12); for (let i = 0; i < 18; i++) { const b = f >> i & 1; set(Math.floor(i / 3), n - 11 + i % 3, b); set(n - 11 + i % 3, Math.floor(i / 3), b); } }
    const free = []; let up = true; for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c--; for (let k = 0; k < n; k++) { const r = up ? n - 1 - k : k; for (const x of [c, c - 1]) if (m[r][x] === null) free.push([r, x]); } up = !up; }
    const MASK = [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
    let best = null, low = Infinity; MASK.forEach((f, k) => { const M = m.map(r => [...r]); free.forEach(([r, c], i) => { const b = i < 8 * out.length ? out[i >> 3] >> (7 - i % 8) & 1 : 0; M[r][c] = !!(b ^ (f(r, c) === 0)); }); format(M, k); const p = QR.penalty(M); if (p < low) { low = p; best = M; } }); return best;
  },
  penalty(M) {
    const n = M.length; let p = 0, dark = 0; const lines = [...M, ...M.map((_, c) => M.map(r => r[c]))];
    for (const l of lines) { let run = 1; for (let i = 1; i <= n; i++) if (i < n && l[i] === l[i - 1]) run++; else { if (run > 4) p += run - 2; run = 1; } const s = l.map(v => v ? 1 : 0).join(''); for (const q of ['10111010000', '00001011101']) for (let i = s.indexOf(q); i >= 0; i = s.indexOf(q, i + 1)) p += 40; }
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { dark += M[r][c]; if (r && c && M[r][c] === M[r - 1][c] && M[r][c] === M[r][c - 1] && M[r][c] === M[r - 1][c - 1]) p += 3; }
    return p + 10 * Math.floor(Math.abs(dark / n / n - .5) * 20);
  },
  svg(text, px = 240) { const m = QR.make(text), n = m.length + 8; let d = ''; m.forEach((r, i) => { for (let j = 0; j < r.length; j++) if (r[j]) { let k = j; while (r[k + 1]) k++; d += `M${j + 4} ${i + 4}h${k - j + 1}v1h-${k - j + 1}z`; j = k; } }); return `<svg xmlns="http://www.w3.org/2000/svg" class="qr" viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#000" d="${d}"/></svg>`; }
};
if (typeof module !== 'undefined') module.exports = QR;
