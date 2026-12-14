// Texturas del mundo, dibujadas por código (paleta cálida postapocalíptica)
import { makeRng } from "./world-gen.js";

function tex(scene, key, w, h, draw) {
  if (scene.textures.exists(key)) return;

  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  draw(g, w, h);
  g.generateTexture(key, w, h);
  g.destroy();
}

function shadow(g, w, h, k = 0.8) {
  g.fillStyle(0x000000, 0.28);
  g.fillEllipse(w / 2, h - 6, w * k, 13);
}

function speckle(g, size, base, colors, count, seed) {
  const r = makeRng(seed);

  g.fillStyle(base, 1);
  g.fillRect(0, 0, size, size);

  for (let i = 0; i < count; i++) {
    g.fillStyle(colors[Math.floor(r() * colors.length)], 1);
    const s = 2 + Math.floor(r() * 3);
    g.fillRect(Math.floor(r() * size), Math.floor(r() * size), s, s);
  }
}

function rock(g, w, h, base, hi, lo) {
  shadow(g, w, h, 0.95);

  const p = f => f.map(([x, y]) => ({ x: x * w, y: y * (h - 6) }));
  const body = p([[0.08, 0.95], [0.02, 0.55], [0.2, 0.18], [0.5, 0.04], [0.82, 0.2], [0.98, 0.58], [0.9, 0.96]]);

  g.fillStyle(base, 1);
  g.fillPoints(body, true);

  g.fillStyle(hi, 1);
  g.fillPoints(p([[0.2, 0.18], [0.5, 0.04], [0.66, 0.12], [0.42, 0.42], [0.14, 0.5]]), true);

  g.fillStyle(lo, 1);
  g.fillPoints(p([[0.9, 0.96], [0.98, 0.58], [0.82, 0.2], [0.7, 0.5], [0.72, 0.96]]), true);

  g.lineStyle(2, 0x2a1810, 0.9);
  g.strokePoints(body, true);

  g.lineStyle(1, 0x2a1810, 0.6);
  g.lineBetween(0.36 * w, 0.5 * h, 0.5 * w, 0.8 * h);
}

export function createWorldTextures(scene) {
  tex(scene, "px", 2, 2, g => {
    g.fillStyle(0xffffff, 1);
    g.fillRect(0, 0, 2, 2);
  });

  tex(scene, "coin", 8, 8, g => {
    g.fillStyle(0xb8860b);
    g.fillRect(2, 0, 4, 8);
    g.fillRect(0, 2, 8, 4);
    g.fillStyle(0xffd54a);
    g.fillRect(2, 1, 4, 6);
    g.fillRect(1, 2, 6, 4);
    g.fillStyle(0xfff3a0);
    g.fillRect(2, 2, 2, 2);
  });

  tex(scene, "dust", 8, 8, g => {
    g.fillStyle(0xffffff, 0.25);
    g.fillCircle(4, 4, 4);
    g.fillStyle(0xffffff, 0.5);
    g.fillCircle(4, 4, 2.5);
  });

  tex(scene, "shadow", 64, 18, g => {
    g.fillStyle(0x000000, 1);
    g.fillEllipse(32, 9, 60, 14);
  });

  // Suelos
  tex(scene, "ground_sand", 256, 256, g =>
    speckle(g, 256, 0xd7a161, [0xe6bb7c, 0xc98f54, 0xcf9a5c, 0xeacb92], 420, 3));
  tex(scene, "ground_dune", 256, 256, g =>
    speckle(g, 256, 0xdcaa68, [0xedc88a, 0xcf9a5c, 0xe2b574, 0xf0d6a0], 380, 5));
  tex(scene, "ground_rock", 256, 256, g => {
    speckle(g, 256, 0xa65f3b, [0xb9714a, 0x8a4a2e, 0x7d4329, 0xc58058], 420, 9);
    g.lineStyle(1, 0x6a3622, 0.7);
    for (let i = 0; i < 9; i++) {
      g.lineBetween(i * 31, (i * 53) % 256, i * 31 + 40, (i * 53) % 256 + 18);
    }
  });
  tex(scene, "ground_ruin", 256, 256, g => {
    speckle(g, 256, 0x8c7c6f, [0x9b8b7d, 0x6f6358, 0xa89a8c, 0x5e544b], 360, 12);
    g.lineStyle(2, 0x5b5148, 0.7);
    for (let i = 0; i <= 256; i += 64) {
      g.lineBetween(i, 0, i, 256);
      g.lineBetween(0, i, 256, i);
    }
  });
  tex(scene, "ground_ash", 256, 256, g => {
    speckle(g, 256, 0x5f5149, [0x7a6a5e, 0x3f342f, 0x6b5b50, 0x4b3f38], 400, 15);
    g.fillStyle(0xd8702f, 1);
    for (let i = 0; i < 10; i++) g.fillRect((i * 97) % 254, (i * 61) % 254, 2, 2);
  });

  // Piedras
  tex(scene, "rock_s", 36, 26, g => rock(g, 36, 26, 0x8a5a3c, 0xb27a52, 0x5e3a28));
  tex(scene, "rock_m", 70, 56, g => rock(g, 70, 56, 0x8a5a3c, 0xb27a52, 0x5e3a28));
  tex(scene, "rock_l", 130, 96, g => rock(g, 130, 96, 0x7d4f35, 0xa86f4a, 0x56331f));

  tex(scene, "dune", 240, 90, g => {
    g.fillStyle(0xc99556, 0.5);
    g.fillEllipse(120, 56, 236, 56);
    g.fillStyle(0xe8c284, 0.55);
    g.fillEllipse(104, 46, 180, 36);
    g.fillStyle(0xf1d49a, 0.5);
    g.fillEllipse(96, 40, 110, 18);
  });

  // Cactus
  tex(scene, "cactus", 40, 78, g => {
    shadow(g, 40, 78, 0.7);
    g.fillStyle(0x4e7a35, 1);
    g.fillRect(15, 6, 11, 66);
    g.fillRect(4, 28, 11, 7);
    g.fillRect(4, 18, 7, 17);
    g.fillRect(26, 38, 11, 7);
    g.fillRect(30, 26, 7, 19);
    g.fillStyle(0x6f9c48, 1);
    g.fillRect(17, 8, 4, 62);
    g.fillRect(5, 20, 3, 14);
    g.fillRect(31, 28, 3, 16);
    g.fillStyle(0x2f4d22, 1);
    g.fillRect(23, 8, 3, 62);
    g.fillStyle(0xe8e0b0, 1);
    for (let y = 12; y < 66; y += 9) g.fillRect(14, y, 1, 2);
  });

  tex(scene, "bones", 48, 26, g => {
    g.fillStyle(0x000000, 0.2);
    g.fillEllipse(24, 20, 44, 10);
    g.fillStyle(0xe6dcc4, 1);
    g.fillRect(4, 14, 30, 3);
    g.fillRect(8, 8, 3, 12);
    g.fillRect(15, 7, 3, 13);
    g.fillRect(22, 8, 3, 12);
    g.fillRect(29, 9, 3, 11);
    g.fillCircle(40, 13, 6);
    g.fillStyle(0x3a2d22, 1);
    g.fillRect(38, 11, 2, 3);
    g.fillRect(42, 11, 2, 3);
    g.fillStyle(0xb9ae92, 1);
    g.fillRect(4, 17, 30, 1);
  });

  tex(scene, "post", 22, 76, g => {
    shadow(g, 22, 76, 0.8);
    g.fillStyle(0x5b3b24, 1);
    g.fillRect(8, 6, 6, 64);
    g.fillStyle(0x7a5233, 1);
    g.fillRect(8, 6, 2, 64);
    g.fillStyle(0x3a2616, 1);
    g.fillRect(12, 6, 2, 64);
    g.lineStyle(1, 0x2b2b2f, 1);
    g.lineBetween(0, 20, 22, 26);
    g.lineBetween(0, 28, 22, 33);
    g.fillStyle(0x6b6b74, 1);
    g.fillRect(2, 22, 2, 2);
    g.fillRect(16, 27, 2, 2);
  });

  tex(scene, "sign", 50, 82, g => {
    shadow(g, 50, 82, 0.6);
    g.fillStyle(0x4b3a2c, 1);
    g.fillRect(22, 22, 5, 54);
    g.fillStyle(0xb8832e, 1);
    g.fillRect(4, 4, 42, 30);
    g.fillStyle(0xe2aa43, 1);
    g.fillRect(6, 6, 38, 4);
    g.fillStyle(0x2a1d14, 1);
    g.fillRect(4, 4, 42, 2);
    g.fillRect(4, 32, 42, 2);
    g.fillTriangle(25, 11, 14, 29, 36, 29);
    g.fillStyle(0xe2aa43, 1);
    g.fillRect(24, 17, 3, 7);
    g.fillRect(24, 25, 3, 2);
    g.fillStyle(0x6b3a22, 1);
    g.fillRect(36, 8, 4, 2);
    g.fillRect(8, 24, 5, 2);
  });

  tex(scene, "grass", 32, 24, g => {
    g.fillStyle(0x000000, 0.12);
    g.fillEllipse(16, 21, 26, 6);
    const cols = [0xb59a52, 0xcdb468, 0x8f7a3e];
    for (let i = 0; i < 9; i++) {
      g.lineStyle(2, cols[i % 3], 1);
      const bx = 6 + i * 2.5;
      g.lineBetween(bx, 22, bx + (i - 4) * 2.2, 4 + (i % 3) * 3);
    }
  });

  tex(scene, "debris", 56, 30, g => {
    shadow(g, 56, 30, 0.9);
    g.fillStyle(0x6e6258, 1);
    g.fillRect(4, 12, 20, 12);
    g.fillRect(22, 8, 18, 16);
    g.fillRect(36, 14, 14, 10);
    g.fillStyle(0x93867a, 1);
    g.fillRect(4, 12, 20, 3);
    g.fillRect(22, 8, 18, 3);
    g.fillStyle(0x463e37, 1);
    g.fillRect(4, 21, 20, 3);
    g.fillRect(36, 21, 14, 3);
    g.lineStyle(2, 0x7a3a22, 1);
    g.lineBetween(30, 8, 36, 0);
    g.lineBetween(14, 12, 10, 4);
  });

  tex(scene, "column", 56, 140, g => {
    shadow(g, 56, 140, 0.8);
    g.fillStyle(0x8f8173, 1);
    g.fillRect(12, 28, 32, 106);
    g.fillStyle(0xb1a393, 1);
    g.fillRect(12, 28, 9, 106);
    g.fillStyle(0x5e5349, 1);
    g.fillRect(36, 28, 8, 106);
    g.fillStyle(0x8f8173, 1);
    g.fillPoints([{ x: 12, y: 28 }, { x: 24, y: 14 }, { x: 30, y: 22 }, { x: 44, y: 8 }, { x: 44, y: 28 }], true);
    g.lineStyle(2, 0x7a3a22, 1);
    g.lineBetween(26, 16, 22, 0);
    g.lineBetween(38, 12, 42, 0);
    g.lineStyle(1, 0x3e362f, 0.8);
    for (let y = 48; y < 130; y += 24) g.lineBetween(12, y, 44, y);
    g.fillStyle(0x3e362f, 1);
    g.fillRect(8, 128, 40, 8);
  });

  tex(scene, "wall", 76, 78, g => {
    shadow(g, 76, 78, 0.95);
    g.fillStyle(0x867769, 1);
    g.fillRect(6, 20, 64, 52);
    g.fillStyle(0xa89988, 1);
    g.fillRect(6, 20, 64, 8);
    g.fillStyle(0x5a4f45, 1);
    g.fillRect(58, 28, 12, 44);
    g.lineStyle(1, 0x3e362f, 0.9);
    g.lineBetween(6, 46, 70, 46);
    g.lineBetween(30, 20, 30, 46);
    g.lineBetween(46, 46, 46, 72);
    g.fillStyle(0x3a2d26, 1);
    g.fillRect(14, 30, 10, 8);
    g.lineStyle(2, 0x7a3a22, 1);
    g.lineBetween(20, 20, 24, 8);
    g.lineBetween(52, 20, 58, 10);
  });

  tex(scene, "wreck", 124, 76, g => {
    shadow(g, 124, 76, 0.95);
    g.fillStyle(0x6a3f2a, 1);
    g.fillRect(8, 26, 108, 38);
    g.fillStyle(0x8c5538, 1);
    g.fillRect(8, 26, 108, 8);
    g.fillStyle(0x4a2a1c, 1);
    g.fillRect(8, 56, 108, 8);
    g.fillStyle(0x55453c, 1);
    g.fillPoints([{ x: 30, y: 26 }, { x: 44, y: 8 }, { x: 88, y: 8 }, { x: 100, y: 26 }], true);
    g.fillStyle(0x1b2127, 1);
    g.fillRect(48, 12, 16, 12);
    g.fillRect(68, 12, 16, 12);
    g.fillStyle(0x1b1b1f, 1);
    g.fillCircle(30, 64, 10);
    g.fillCircle(94, 64, 10);
    g.fillStyle(0x6b6b74, 1);
    g.fillCircle(30, 64, 4);
    g.fillCircle(94, 64, 4);
    g.fillStyle(0xa04a22, 1);
    g.fillRect(14, 38, 10, 5);
    g.fillRect(70, 44, 18, 6);
  });

  tex(scene, "tower", 140, 400, g => {
    shadow(g, 140, 400, 0.7);
    const iron = 0x5b4538;
    g.lineStyle(5, iron, 1);
    g.lineBetween(30, 392, 56, 90);
    g.lineBetween(110, 392, 84, 90);
    g.lineStyle(3, 0x7a5a48, 1);
    for (let y = 392; y > 110; y -= 46) {
      const k = (392 - y) / 302;
      const lx = 30 + 26 * k;
      const rx = 110 - 26 * k;
      g.lineBetween(lx, y, rx, y - 46);
      g.lineBetween(rx, y, lx, y - 46);
      g.lineBetween(lx, y, rx, y);
    }
    g.fillStyle(0x4a382d, 1);
    g.fillRect(44, 70, 52, 24);
    g.lineStyle(4, iron, 1);
    g.lineBetween(56, 90, 40, 40);
    g.lineBetween(84, 90, 100, 60);
    g.lineStyle(2, 0x7a3a22, 1);
    g.lineBetween(40, 40, 30, 20);
    g.lineBetween(100, 60, 112, 44);
    g.fillStyle(0xb8501f, 0.9);
    g.fillRect(60, 76, 6, 4);
    g.fillRect(74, 82, 5, 4);
  });

  tex(scene, "antenna", 64, 300, g => {
    shadow(g, 64, 300, 0.6);
    g.lineStyle(4, 0x6b5a4d, 1);
    g.lineBetween(32, 292, 32, 36);
    g.lineStyle(2, 0x8a7766, 1);
    g.lineBetween(32, 120, 8, 160);
    g.lineBetween(32, 120, 56, 160);
    g.lineBetween(12, 60, 52, 60);
    g.lineBetween(18, 80, 46, 80);
    g.fillStyle(0x7d6c5c, 1);
    g.fillEllipse(44, 44, 26, 14);
    g.fillStyle(0x4a3f36, 1);
    g.fillEllipse(44, 46, 22, 8);
    g.fillStyle(0xc83a2a, 1);
    g.fillRect(30, 32, 4, 4);
  });

  tex(scene, "shelter", 300, 230, g => {
    shadow(g, 300, 230, 0.95);
    g.fillStyle(0x5d5148, 1);
    g.fillRect(20, 60, 260, 160);
    g.fillStyle(0x7d7064, 1);
    g.fillRect(20, 60, 260, 16);
    g.fillStyle(0x3f362f, 1);
    g.fillRect(20, 204, 260, 16);
    g.fillStyle(0x6c6054, 1);
    g.fillRect(40, 30, 100, 36);
    g.fillRect(190, 40, 60, 26);
    g.fillStyle(0x2a2d33, 1);
    g.fillRect(112, 120, 76, 100);
    g.fillStyle(0x3d424b, 1);
    g.fillRect(116, 124, 68, 92);
    g.fillStyle(0x23262c, 1);
    g.fillRect(148, 124, 4, 92);
    g.fillStyle(0xe2b24a, 1);
    g.fillRect(132, 96, 36, 10);
    g.fillStyle(0xffe08a, 1);
    g.fillRect(34, 96, 18, 14);
    g.fillRect(248, 96, 18, 14);
    g.fillStyle(0x3fdc72, 1);
    g.fillRect(142, 106, 16, 6);
    g.lineStyle(3, 0x7a6a5c, 1);
    g.lineBetween(220, 40, 220, 0);
    g.lineBetween(208, 12, 232, 12);
    g.fillStyle(0xc83a2a, 1);
    g.fillRect(218, 0, 5, 5);
    g.lineStyle(2, 0x2c2621, 0.8);
    g.lineBetween(60, 90, 90, 120);
    g.lineBetween(210, 150, 250, 190);
  });

  tex(scene, "toxic", 128, 96, g => {
    g.fillStyle(0x24401a, 1);
    g.fillEllipse(64, 48, 126, 92);
    g.fillStyle(0x3f8a22, 1);
    g.fillEllipse(64, 48, 112, 78);
    g.fillStyle(0x7ad138, 1);
    g.fillEllipse(58, 44, 80, 50);
    g.fillStyle(0xc4f55a, 0.8);
    g.fillEllipse(48, 38, 36, 18);
    g.fillStyle(0xe6ff9a, 0.9);
    g.fillCircle(78, 52, 4);
    g.fillCircle(40, 56, 3);
  });

  tex(scene, "glow", 160, 120, g => {
    for (let i = 0; i < 6; i++) {
      g.fillStyle(0x9aff3a, 0.05 + i * 0.015);
      g.fillEllipse(80, 60, 160 - i * 20, 120 - i * 15);
    }
  });

  if (!scene.textures.exists("vignette")) {
    const canvas = scene.textures.createCanvas("vignette", 800, 450);
    const ctx = canvas.getContext();
    const grad = ctx.createRadialGradient(400, 225, 150, 400, 225, 480);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(22,8,0,0.62)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 450);
    canvas.refresh();
  }
}
