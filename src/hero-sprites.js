// Personaje 64x112 px hecho a mano en pixel art, escrito como texto.
// No usa imágenes: la hoja se dibuja en el momento con código.
// Cada fila es una lista de pares: letra del color + cuántos pixeles seguidos.
// El punto "." es transparente. El contador va de "0" (=1) a "_" (=64).
// Filas: abajo (frente), arriba (espalda), derecha. La izquierda es la derecha reflejada.

export const HERO_W = 64;
export const HERO_H = 112;

const COUNTS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";

// letra: [familia de color, color hex]
const PAL = {
  a: ["skin", "f6d6b8"],
  b: ["skin", "e8b793"],
  c: ["skin", "c48a69"],
  d: ["skin", "8e5a43"],
  e: ["hair", "4a4d6a"],
  f: ["hair", "2a2b3b"],
  g: ["hair", "191a26"],
  h: ["hair", "0d0d15"],
  i: ["tip", "ffffff"],
  j: ["tip", "eceef6"],
  k: ["tip", "bcc0d6"],
  l: ["tip", "7f849e"],
  m: ["red", "e4484e"],
  n: ["red", "bb262d"],
  o: ["red", "8c1a24"],
  p: ["red", "570f19"],
  q: ["blk", "43444f"],
  r: ["blk", "25252f"],
  s: ["blk", "17171f"],
  t: ["blk", "0a0a10"],
  u: ["jean", "c6e5f3"],
  v: ["jean", "93c6df"],
  w: ["jean", "6ea2c0"],
  x: ["jean", "46738f"],
  y: ["wash", "dcf0f8"],
  z: ["pur", "d9a2ff"],
  A: ["pur", "9a55e8"],
  B: ["pur", "623099"],
  C: ["pur", "3a1b60"],
  D: ["sil", "f0f0f6"],
  E: ["sil", "bfc0cc"],
  F: ["sil", "8a8b99"],
  G: ["sil", "51525e"],
  H: ["wht", "f2f2f6"],
  I: ["wht", "c9cad6"],
  J: ["wht", "8f90a2"],
  K: ["eye", "39b86a"],
  L: ["eyeD", "1c6a3c"],
  M: ["sclera", "f4f1ee"]
};

// Color del contorno según la familia de color (por defecto: negro)
const OUTLINE = {
  skin: "8e5a43",
  hair: "0d0d15",
  tip: "7f849e",
  red: "570f19",
  blk: "0a0a10",
  jean: "46738f",
  pur: "3a1b60",
  sil: "51525e",
  wht: "8f90a2",
  wash: "46738f",
  eye: "8e5a43",
  sclera: "8e5a43"
};
const OUTLINE_DEFAULT = "0a0a10";

const ART = {
  down: [
    "._",
    "._",
    ".ui2.t",
    ".ti1j1i0.s",
    ".hk0.7e1g6e0.6k1.h",
    ".ik1.4e1f1g3f2e0.3e0g0k0.i",
    ".jk1.2e1g2f3g1f1e0.1e1g0.j",
    ".kk0g0.0e1f9g1f0e2g1.j",
    ".lg1e0f2g2e3g0f3e0g1.k",
    ".mg0f1e2g0b0g0f2e0g1f1g1.l",
    ".me0g1e0f0g1b1g1f1e1g0f0g1.l",
    ".mg1e1f0g3b0g2f1g3.l",
    ".ng0e0f1g1b3g0f0g0f0g0e0g0.m",
    ".me0g0e0f1g1d1b1d0g1f0g0e1.m",
    ".le0g0f0e0g0k1K0M0b2M0K0j0e1k0g1.l",
    ".lg1e1g0k0M0L0M0r0s0b0M0L0k0e0g1f0e0.l",
    ".ke0g0f0e0f0g0k0q2r0t0s2c0e0g1f0e1.k",
    ".je0g1f0e0f0g0q3r0t0s3e0g1f0g0f0g0.j",
    ".je0g1f0e0f0g0q3r0t0s3e0g1f2g0.j",
    ".ie0g1f1e0f0g0q2r1t0s2t0e0g0f2e0f0g0.i",
    ".ie0g1f0e1f0g0r0q0t0r1t0s2t0e0g0f0g0f0g0f0g0.i",
    ".he1g1f0e0f0g1.0r0q0t0r0t0s1t0.0e0f0g1f2g1.h",
    ".he0g1f1e0f0g1.1r0t0r1s0t0.1e0f0g1f1e0f0g0.h",
    ".ge1g1f1k0j0k0.2b1t0r0s0c0.1k0j0k0e0f1e0f0g1.g",
    ".ge0g0f0g0f1g0j0k0.2b1c3.2j0k0g0f1e0f0g0f0.g",
    ".fe1g2f0g1k1r0.0b1c5q1k1.0f1g0f1g1.f",
    ".fe0f0g1f1g0q0k0r2b1d4c0q1k0r1e0f3g1.f",
    ".fe0g0f0g0f1q3r1b1d4c0q1r3f1e0f0g1.f",
    ".fe0g0m1n3q1r1s0.5r6o0m0e0f0g1.f",
    ".fe0g0m1n3q0r0s4r8s0r1m1n0g1.f",
    ".ee1g0m1n1o1t3s2r6t3n0m2n0k0.f",
    ".ei0k1m0H1n0o1r1n2s0I0r2I0o1r2s0o0n0m2n1.f",
    ".ei0k1m1n1o1n5I0r2I0o1n2o1n1m1H1n0.e",
    ".ek1m2n1o1n5I0r2I0o1n2o1n1m2n1.e",
    ".ek0.0m1H1n0o1n2o0n1I0r2I0o1n2o1.0n0m2H1n0.d",
    ".gm2n0o2n2o2I0r2I0o0n3o1.1m3n2.c",
    ".gm2n0o2n2p0o1I0r2I0o0n0p0n1o1.2m2H1n0.c",
    ".gm1H1o2n2p0o1I0r2I0o0n0p0n1o1.2m3n1.c",
    ".gm2n0o2n2p0o1I0r2I0o0n0p0n1o1.2m3H1.c",
    ".gm2n0o2n2p0o1I0r2I0o0n0p0n0o2.3m2o0n1.b",
    ".gm1H1o1m0n2p0o1I0r2E0o0n0p1o2.3m3o0n0.b",
    ".gn0m1n0o1p1n1p0o1I0r2E0o0n0p0n0p0o1.3o5.b",
    ".gn0m1n0o1m0n0p1o0p0o0E0r2n0o0p0n1o0p0.4o6.a",
    ".gn0m0H1o1m0n2p1o0E0r2n0o0p0n1o1.4H2o3.a",
    ".hm1n1o0m0n2o0p0o0r3n1p0n1o1.4o2H2.b",
    ".hm0n2.0m0n2o0p0o0r3n1p0n1o1.4c1b0o2.b",
    ".hm0n2.0m0n2o0p0o0r3n1p0n1o1.3c3a2p0.a",
    ".hn3.0m0n2o0p0o0r3n1p0n1o1.2c1a4.c",
    ".ho4m0n2o0p0s0r4n0p0n1o1.2c2a2.d",
    ".hH4m0n2o1s0r4n3o1.1c3a2.d",
    ".ho4m0n2o1s0r4n3o1.0c4a1.e",
    ".ho4.0n2o1r5n3o0.0c4b1.f",
    ".hs1r2o5r5o5s1r2b0.g",
    ".hs1r2H4.0r5H4.0s1r2.h",
    ".hs1r2.0o3.0E5F0o3.0s1r2.h",
    ".it4r4E0D3E0F0r4t4.h",
    ".is0r4z0r1z0E0D0t0E0t0E0F0z0r1z0r0s1r2.h",
    ".nr0A0B0r0A0E0D3E0F0A0B0r0A0B0.m",
    ".nu2v1E1D0t0E1F0v3.n",
    ".nu2v1E5F0v2x0.n",
    ".nx1u0v1G5F0v3.n",
    ".nu1x0v4.0u2v4.m",
    ".nu2v4.1u1v4.m",
    ".nu2v1w0v1.1u1v3w0.m",
    ".nu1v2w1v0.1u0v1t6.j",
    ".nu1v2w2.1u0v1t0r0H2r0t0.j",
    ".ny0u0v2w2.1u0v1t0H4t0.j",
    ".mu2v2w2.1u0v1t0H0t0H0t0H0t0.j",
    ".mu2v2w2.1u0v1t0H4t0.j",
    ".mu2v2w2.1u0v1t0r0H0r0H0r0t0.j",
    ".mx0u0y0v2w2.1u0v1t0r4t0.j",
    ".mu0x1v2w1.3v1t6.j",
    ".mu2x1v0w1.3v4w2.k",
    ".lu3v1x0w1.3v4w3.j",
    ".lu0y0u1v2w1.3y0v3w3.j",
    ".lu3v2w1.3v4w3.j",
    ".ly0u0x0u0v2w1.3v4w3.j",
    ".lu2x0v2w1.3v0x0v2w3.j",
    ".lu2v0x0v0w2.3u0v0x1v0w3.j",
    ".mu1v0x0v0w2.3u0v2x0w2.k",
    ".mu1v0y0x0w2.3u0v3x0w1.k",
    ".mu1v2x0w0.5v3w0x1.k",
    ".mu1v2w0x0.5v0y0v2w1.k",
    ".nu0v2w1.5v4w0.l",
    ".nu0v2w1.5v4w0.l",
    ".ov3w0.5v4.m",
    "._",
    ".ov2w1.5v3w1.l",
    ".ov2w1.5v3w1.l",
    ".ov2w1.5v3w1.l",
    ".ov2w1.5v3w1.l",
    ".ov2w1.5v3w1.l",
    ".oy0v1w1.6v3w1.k",
    ".ov2w1.6v3w1.k",
    ".ov2w1.6v3w1.k",
    ".ov2w1.6v3w1.k",
    ".ov2w1.6v3w1.k",
    ".ox5.5x6.j",
    "._",
    ".nq6.5q6.j",
    ".nq6.5q6.j",
    ".nr6.5r6.j",
    ".nr6.5r6.j",
    ".nr2E0r2.6r2E0r2.i",
    ".nr2E0r2.6r2E0r2.i",
    ".kra.4r8.h",
    ".kr0q3r5.4r6q1r1.f",
    ".jr1q3r6.3r8q2r0.d",
    ".jr1q3r6.2rcq1.c",
    ".jHc.2Hg.a",
    ".jHc.2Hg.a",
    ".kIb.2Ig.a"
  ],
  up: [
    "._",
    ".ui3.s",
    ".ti1j2i0.r",
    ".sg7.q",
    ".gk0.7e4f4e2.5k1.g",
    ".hk0i0.4e1f2g4f3e0.2e0g0k0.h",
    ".ik0i0.2e1g3f4g3f0e0.0e1g0.i",
    ".jk0e0.0e1fdg1e1g1.i",
    ".kg1e0f3g6f5e0g1.j",
    ".lg0e0g4.5g3f1g1.k",
    ".lg2e2fag0f0g0.l",
    ".lg0.0e3fbg1.l",
    ".me4fb.0g0.l",
    ".lg0e3fdg0.l",
    ".lg0e3fde0.l",
    ".ke0g0e3f9g1f1e0g0.k",
    ".ke0g0e1rfe0g0.k",
    ".je4sfe0g1.j",
    ".je0g0e4f8g4f1g0.j",
    ".ie1g0e3f9g5f0g1.i",
    ".ie0f0g0f0e2fag3f1g1.i",
    ".ie0g0f3e0fag3f2g0.i",
    ".he1g0f1g0fcg1f0g0f2g1.h",
    ".he0f0g0f1g0e0fcg0f0g0f2g1.h",
    ".he0f0g0f0g1e0f1g0f0g0e0f0g0f0.0e0f1g0f0g0f2g0f0.h",
    ".ge1g0f1g0.0e0f1g0f0g0e0f0g0f0g0e0f1g0f0g0f3g1.g",
    ".ge0f0g0f1g0.0e0f1g0f0g0e0f0g0f0g0e0f0g0f1g0f3g1.g",
    ".ge0f0g0f0g1r0e0f1g0f0g0e0f0g0f0g0e0f0g0f1g0e0f2g1.g",
    ".ge0g0f1g0r1e0f0g0f1g0e0f0g0f0g0e0f0g0f1g1f3g0.g",
    ".ge0g0f1g0r1e0f0g0f1g0k0j0k0j0k0e0f0g0f1g0m0f3g0.g",
    ".ge0g0f0g1r1e0f0g0f0g1r0j0k2e0f0g0f0g1m0e0f2g0.g",
    ".fi1k0j0k0m0r1e0f0g0f0g0r1i0k1r0e0f0g0f0g0m1k0j2k1.f",
    ".en0i0k0j0k1n0m0r0e0f0g0f0g0r1k1r1g0f0g0f0g0m1n0k0j2k0.f",
    ".en0i0k2n1m1i0j0k2r2k0r2j1k1m1n1k0j1k0.f",
    ".dn0m0k1n2.0m1k0j0k1q0r0I0r2I0r0k0j0k0o0m1n0H1k2.f",
    ".cn0m1k0m0n1.1m2k2q0r0I0r2I0s1j0k0o0m1n1o2k0.f",
    ".cn0m3n0.2o3k1q0r0I0r0t0r0I0s1k1o0m1n1o2.g",
    ".cn0m2n1.2m3q2r0I0r0t0r0I0s2o1m1n0H1o1.g",
    ".cm3o0.3m3n0t1r0I0r0t0r0I0s0t0n0o1m1n1o2.g",
    ".bn0m3o0.3m3n0q1t0E0r0t0r0E0t0s0n0o1m1n1o2.g",
    ".bn0m2o0n0.3m3n0q1r0t4s1n0o1m1n0H1o0.h",
    ".ao5.4m3n0q1r2t0r0s2n0o1m1n1o1.h",
    ".ao6.3m3n0q1r2t0r0s2n0o1m1n1o1.h",
    ".bH2o2.4m2n1q0r2t0r0s1n1o1m1n0H1o0.h",
    ".bo2H2.4m2n1r3t0r0s0n2o2m0n2o0.h",
    ".bp0b0p0o2.4m2n2r2t0r0s0n2o2n3.i",
    ".ep0b0p1.3m2n3r1t0r0n3o2n3.i",
    ".hb0.3m1n6p0n4o2n3.i",
    ".ib1.1m1n6p0n3o7.i",
    ".ia0b1.0m1n6p0n3o2H4.i",
    ".ja0b2m0n6p0n3o7.i",
    ".ka0b2n6p0n3o7.i",
    ".ka1r3ocr3s0.i",
    ".la0r3Hcr3s0.i",
    ".mr3obr4.j",
    ".mt4rf.j",
    ".mr5z0r1z0r1z0r1z0r4.j",
    ".nr1A0B0r0A0B0r0A0B0r0A0B0r0A0B0r0.m",
    ".nu2v4.0u2v3.n",
    ".nu2v3w0.0u2v3.n",
    ".nu2v2w1.0u2v4.m",
    ".nu2v1w2.0u2v4.m",
    ".nu0x5.1u1x5.m",
    ".mu1x0w3x0.1u1x0w3x0.m",
    ".mu1x0w3x0.1u1x0w0y0w1x0v0.l",
    ".mu1x0w3x0.1u1x0w3x0w0.l",
    ".mu0y0x0w3x0.1u1x0w3x0w0.l",
    ".mu1x0w3x0.1u1x0w3x0w0.l",
    ".mu1x0w3x0.1u1x0w3x0w0.l",
    ".mu1x5.1u1x5w0.l",
    ".mu2v1w2.1u1v4w2.k",
    ".mu2v1w2.1u1v4w2.k",
    ".lu3v1w1.2u1y0v3w2.k",
    ".lu3v1w1.2u1v4w2.k",
    ".lu0y0u1v1w1.2u1v4w2.k",
    ".lu3v1w1.2u1v4w2.k",
    ".lu1x0u0v1w1.2u1v4w2.k",
    ".lu2x0v1w1.2u1v4w2.k",
    ".lu3x0v0w1.2u0v0x0v3w1.l",
    ".mu2x0v1w0.2u0v1x1v1w1.l",
    ".mu2v0y0v0w0.2u0v3x0v0w1.l",
    ".mu2v1x0w0.3v4x1w0.l",
    ".mu2v2w0.3v4y0w0x0.l",
    ".nu1v2w0.3v5w0.m",
    ".ou0v3.3v5w0.m",
    ".pv3.3v5.n",
    "._",
    ".ov3w1.2v4w1.m",
    ".ov3w1.2v4w1.m",
    ".ov3w1.2v4w1.m",
    ".ov3w1.2v4w1.m",
    ".ov3w1.2v4w1.m",
    ".ov3w1.3v4w1.l",
    ".ov3w1.3v4w1.l",
    ".ov3w1.3v4w1.l",
    ".ov3w1.3v4w1.l",
    ".ov3w1.3v4w1.l",
    ".ox6.2x7.k",
    "._",
    ".nq7.2q7.k",
    ".nq7.2q7.k",
    ".nr7.2r7.k",
    ".nr7.2r7.k",
    ".nr3E0r2.2r3E0r2.k",
    ".nr7.2r7.k",
    ".lrl.j",
    ".lrl.j",
    ".krn.i",
    ".krn.i",
    ".kHn.i",
    ".kHn.i",
    "._"
  ],
  right: [
    "._",
    "._",
    ".Bi2k0.l",
    ".xe1.0i1j0k1.l",
    ".ue3f0g1f1g0.m",
    ".hk0i2e2.4e1f2g0f1g2.m",
    ".ik0j1f2e1.1e1f0g2f0g2f0g0.m",
    ".jk1g0f3e2f0g4f2g0f0.m",
    ".kk0g2f1e1f1g1b1g0e2f1g0.l",
    ".je1f0g0f0g2f1g2e1g2f0e0g1.l",
    ".ie1f2g3f0e2g0f1g0a0g1f0e0.m",
    ".ie0f2g0f0g1.0g0e0f1g1f0g3f1g0.l",
    ".he1f1g0f1g0.1g1f1g0b0f0g1a1g0f0g0.l",
    ".he0f1g0f1g1.0g1c0f1g1e0g1d2k1.l",
    ".ge1f0g0f2g0.0e0g0c1e0f0g1i0k0b0M1a0.0k0.l",
    ".ge0f1g0f1g1e1g0c1e0f0g1k1b0M0K0L0.0k1.k",
    ".ge0f1g0f0g1e1g1.0c0e0f0g1r0k0q1r1b0.0k0.k",
    ".ge0f0g0f1g0.0e0f0g1.0c0e0f1g0r3q1r0b0.l",
    ".ge0f0g0f0g1e1g2.0g1f1g0r5q1.l",
    ".fe1f0g0f0g0.0e0f0g1.0e1r0f1g0r7.l",
    ".fe0f0g0f1g0.0e0g0f0g0.0e0f0g0e0f0g0r7.l",
    ".fe0f0g0f1g0e1g0f0g0e1g1e0f0g0s2r3.m",
    ".fe0f0g0f1g0e0f0g2e0f0g1e0f0g0t3s1.n",
    ".fe0f0g0f0g1e0g0f0g0.0e0f0g1e0g1t0s2t0.o",
    ".fe0f0g0f0g0e1g0f0g0.0e0f0g1i0k0s0t0s0.r",
    ".fe0f0g0f0g0e0f0g0f0g0q0e0g2k1c2.r",
    ".fi0j0k0j0k0e0f0g2e1g1d0c0k0c2.r",
    ".fk0j0k2e0f0g1r0e0f0g1d0c4.r",
    ".gj0k1.0e0g0f0g0r0e0f0g1o6.q",
    ".gk1.1e0g2r0e0o2n3o2.q",
    ".gk0.2i0k1r1e0o2n3o3.p",
    ".ki0k0r2e0o2H1m0n0H3.p",
    ".kk1r2e0o2n1m1o0m2.p",
    ".kk0s1r1e0o2n1m5.p",
    ".ls1r1k0o2H1n0m4.p",
    ".ls1r2o2n2m5.o",
    ".ls1r2o2n2m1I0m2.o",
    ".ls1r1o3H1n0m1I0m2.o",
    ".ls1r1o3n2m1I0m2.o",
    ".ls1r0o4n2m0p0m0I0m1.o",
    ".ls1t0o4H1n1p0m0E0m1.o",
    ".ls1r0o2n5p0E1m1.o",
    ".ls1r0o2n0o1n4m1.p",
    ".ls1o3n0o1n4m1.p",
    ".ls1o3n0o1n3p0m1.p",
    ".ms0o3n0o1n3p0m1.p",
    ".no6n4m1.p",
    ".no6n4m1.p",
    ".no6n4m1.p",
    ".no4n0o0n4m1.p",
    ".nobm0.q",
    ".oo3H6m0.q",
    ".oob.q",
    ".oH4s1r3H0.q",
    ".oo4s1r4E3F0.l",
    ".or4s1r4E0D1E0F0.l",
    ".or1z0r1z0s0r4E0t0D0E0F0.l",
    ".or1A0B0r0A0s0r5D1E0F0.l",
    ".ow2v2s0r5E2F0.l",
    ".ow2v2s0r5E2F0.l",
    ".nw3v3t4G3F0.l",
    ".nw3v3r4u1.o",
    ".nw3v5u1x0u1.o",
    ".nw3v5u2x0u0.o",
    ".nw3v1t6u0y0.o",
    ".nw2v2t0r0H2r0t0u1.o",
    ".nw2v2t0H4t0u1.o",
    ".nw2v2t0H0t0H0t0H0t0u2.n",
    ".nw2v1y0t0H4t0u2.n",
    ".nw2v2t0r0H0r0H0r0t0u2.n",
    ".nw2v2t0r4t0u1y0.n",
    ".nw2v2t6u2.n",
    ".ow1v7u1y0u1w0.m",
    ".ow1x0v6u4w0.m",
    ".ow1v0x1v4u4w0.m",
    ".ow1v2x1v2u4w1.l",
    ".ow1y0v3x1v1u2y0w1.l",
    ".ow1v6x0v0u3w2.k",
    ".pw0v8u3w2.k",
    ".pw0v8u2w4.j",
    ".pw0v1x1v4u2w4.j",
    ".qv3x0v3u2w4.j",
    ".qv4x2v0u2w4.j",
    ".rv6x0v0u0w4.k",
    ".sv6x1w4.k",
    ".tv6w5.k",
    "._",
    ".tv3w8.k",
    ".tv3w8.k",
    ".tv3w8.k",
    ".tv3w8.k",
    ".tv3w8.k",
    ".tv3w9.j",
    ".tv3w9.j",
    ".tv3w9.j",
    ".tv3w2.0w5.j",
    ".tv3w2.0w5.j",
    ".txe.i",
    "._",
    ".tq6r6.j",
    ".tq6r6.j",
    ".tr6s6.j",
    ".tr6s6.j",
    ".tr2E0r2.0s6.i",
    ".tr2E0r2.0s6.i",
    ".qrbs7.g",
    ".qr9q1r0s7.f",
    ".qrbq1r0s7.d",
    ".preq1s7.c",
    ".pHhI8.a",
    ".pHgI8.b",
    ".pIh.j"
  ]
};

const DIRS = ["down", "up", "right"];
const COLS = ["idle", "a", "b"];

// Convierte las filas de texto en una cuadrícula de letras (null = transparente)
function decode(rows) {
  return rows.map(text => {
    const row = new Array(HERO_W).fill(null);
    let x = 0;

    for (let i = 0; i + 1 < text.length && x < HERO_W; i += 2) {
      const ch = text[i];
      const n = COUNTS.indexOf(text[i + 1]) + 1;

      for (let k = 0; k < n && x < HERO_W; k++) {
        row[x++] = ch === "." ? null : ch;
      }
    }

    return row;
  });
}

// Mueve los pixeles que cumplen la máscara (para levantar un pie al caminar)
function shift(grid, mask, dx, dy) {
  const out = grid.map(row => row.slice());
  const moved = [];

  for (let y = 0; y < HERO_H; y++) {
    for (let x = 0; x < HERO_W; x++) {
      if (grid[y][x] !== null && mask(x, y)) {
        moved.push([x, y, grid[y][x]]);
        out[y][x] = null;
      }
    }
  }

  for (const [x, y, ch] of moved) {
    const nx = x + dx;
    const ny = y + dy;

    if (nx >= 0 && nx < HERO_W && ny >= 0 && ny < HERO_H) out[ny][nx] = ch;
  }

  return out;
}

const sideSplit = y => (y <= 104 ? 38 : 42);

function variants(dir, idle) {
  if (dir === "right") {
    return [
      idle,
      shift(idle, (x, y) => y >= 96 && x > sideSplit(y), 2, -4),
      shift(idle, (x, y) => y >= 96 && x <= sideSplit(y), -2, -4)
    ];
  }

  const split = dir === "down" ? 34 : 33;

  return [
    idle,
    shift(idle, (x, y) => y >= 92 && x <= split, 0, -3),
    shift(idle, (x, y) => y >= 92 && x > split, 0, -3)
  ];
}

function hex(h) {
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16)
  ];
}

// Dibuja un fotograma con su contorno dentro de la hoja
function paint(data, sheetW, ox, oy, grid) {
  const put = (x, y, color) => {
    const i = ((oy + y) * sheetW + ox + x) * 4;
    data[i] = color[0];
    data[i + 1] = color[1];
    data[i + 2] = color[2];
    data[i + 3] = 255;
  };

  const around = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  for (let y = 0; y < HERO_H; y++) {
    for (let x = 0; x < HERO_W; x++) {
      const ch = grid[y][x];

      if (ch !== null) {
        put(x, y, hex(PAL[ch][1]));
        continue;
      }

      for (const [ox2, oy2] of around) {
        const nx = x + ox2;
        const ny = y + oy2;

        if (nx < 0 || ny < 0 || nx >= HERO_W || ny >= HERO_H) continue;

        const near = grid[ny][nx];

        if (near !== null) {
          put(x, y, hex(OUTLINE[PAL[near][0]] || OUTLINE_DEFAULT));
          break;
        }
      }
    }
  }
}

// Devuelve los pixeles RGBA de la hoja completa (3 columnas x 3 filas)
export function buildHeroPixels() {
  const sheetW = HERO_W * COLS.length;
  const sheetH = HERO_H * DIRS.length;
  const data = new Uint8ClampedArray(sheetW * sheetH * 4);

  DIRS.forEach((dir, r) => {
    const frames = variants(dir, decode(ART[dir]));

    frames.forEach((grid, c) => {
      paint(data, sheetW, c * HERO_W, r * HERO_H, grid);
    });
  });

  return { data, width: sheetW, height: sheetH };
}

export function heroVariant(hood, mask) {
  return "00";
}

export function createHeroTextures(scene) {
  if (scene.textures.exists("hero_sheet")) return;

  const { data, width, height } = buildHeroPixels();
  const canvas = scene.textures.createCanvas("hero_sheet", width, height);
  const ctx = canvas.getContext();

  ctx.putImageData(new ImageData(data, width, height), 0, 0);
  canvas.refresh();

  DIRS.forEach((dir, r) => {
    COLS.forEach((col, c) => {
      canvas.add(`${dir}_${col}`, 0, c * HERO_W, r * HERO_H, HERO_W, HERO_H);
    });
  });
}

// La pantalla de carga usa este nombre
export function loadHeroSheet(scene) {
  createHeroTextures(scene);
}

export function createHeroAnimations(scene) {
  for (const dir of DIRS) {
    if (scene.anims.exists(`hero_${dir}_idle`)) continue;

    const f = name => ({ key: "hero_sheet", frame: `${dir}_${name}` });

    scene.anims.create({
      key: `hero_${dir}_idle`,
      frames: [f("idle")],
      frameRate: 1,
      repeat: -1
    });

    scene.anims.create({
      key: `hero_${dir}_walk`,
      frames: [f("a"), f("idle"), f("b"), f("idle")],
      frameRate: 8,
      repeat: -1
    });
  }
      }
