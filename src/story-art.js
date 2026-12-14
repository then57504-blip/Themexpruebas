// Texturas de la historia: ciudad caída, desierto de cristal, cañón, complejo y Arkadia.
import { makeRng } from "./world-gen.js";

function tex(scene, key, w, h, draw) {
  if (scene.textures.exists(key)) return;

  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  draw(g, w, h);
  g.generateTexture(key, w, h);
  g.destroy();
}

function shadow(g, w, h, k = 0.8) {
  g.fillStyle(0x000000, 0.3);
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

// Semicírculo (para el logo partido de Nexara)
function halfDisc(g, cx, cy, r, left) {
  const pts = [];

  for (let i = 0; i <= 12; i++) {
    const a = Math.PI / 2 + (left ? 1 : -1) * (Math.PI * i) / 12;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  }

  g.fillPoints(pts, true);
}

// Rascacielos roto: estructura de concreto con ventanas, huecos y varillas
function tower(g, w, h, o) {
  const r = makeRng(o.seed);
  const base = h - 14;

  shadow(g, w, h, 0.9);

  // Contorno con la parte de arriba rota
  const pts = [{ x: o.x0, y: base }];

  for (let x = o.x0; x <= o.x1; x += 18) {
    pts.push({ x, y: o.top + Math.floor(r() * o.jag) });
  }

  pts.push({ x: o.x1, y: o.top + Math.floor(r() * o.jag) }, { x: o.x1, y: base });

  g.fillStyle(o.color, 1);
  g.fillPoints(pts, true);

  g.fillStyle(0x2e2c2a, 1);
  g.fillRect(o.x1 - 20, o.top + o.jag, 20, base - o.top - o.jag);
  g.fillStyle(0x77726a, 1);
  g.fillRect(o.x0, o.top + o.jag, 8, base - o.top - o.jag);

  const cols = o.cols;
  const cw = (o.x1 - o.x0 - 36) / cols;

  for (let y = o.top + o.jag + 16; y < base - 52; y += 30) {
    for (let c = 0; c < cols; c++) {
      const x = o.x0 + 18 + c * cw;
      const v = r();

      if (v < 0.16) {
        g.fillStyle(0x0d0e12, 1);
        g.fillRect(x, y, cw - 8, 20);
      } else if (v < 0.3) {
        g.fillStyle(r() < 0.5 ? 0x2fd6e8 : 0xe8a83a, 0.9);
        g.fillRect(x, y, cw - 8, 20);
      } else {
        g.fillStyle(0x1d2129, 1);
        g.fillRect(x, y, cw - 8, 20);
        g.fillStyle(0x3d4553, 1);
        g.fillRect(x, y, cw - 8, 3);
      }
    }
  }

  // Varillas de acero que sobresalen
  g.lineStyle(2, 0x7a3a22, 1);

  for (let i = 0; i < 5; i++) {
    const x = o.x0 + 10 + r() * (o.x1 - o.x0 - 20);
    g.lineBetween(x, o.top + o.jag, x + (r() - 0.5) * 16, o.top - 18 + r() * 8);
  }

  // Letrero de neón apagado
  g.fillStyle(o.accent, 0.8);
  g.fillRect(o.x0 + 14, base - 40, 34, 8);
  g.fillStyle(0x0d0e12, 1);
  g.fillRect(o.x0 + 14, base - 26, 70, 22);
  g.fillStyle(0x3a3d46, 1);
  g.fillRect(o.x0 + 20, base - 22, 20, 14);
}

export function createStoryTextures(scene) {
  // ---------- Suelos ----------
  tex(scene, "asphalt", 256, 256, g => {
    speckle(g, 256, 0x34363b, [0x3f4147, 0x2a2c30, 0x484a51, 0x24262a], 380, 21);
    g.lineStyle(2, 0x1c1d20, 0.9);
    g.beginPath();
    g.moveTo(30, 60);
    g.lineTo(70, 90);
    g.lineTo(60, 130);
    g.lineTo(110, 160);
    g.strokePath();
    g.beginPath();
    g.moveTo(180, 30);
    g.lineTo(200, 80);
    g.lineTo(170, 120);
    g.strokePath();
  });

  tex(scene, "ground_city", 256, 256, g => {
    speckle(g, 256, 0x6f6a63, [0x7d776f, 0x5f5a54, 0x8a847b, 0x4f4b46], 420, 22);
    g.lineStyle(1, 0x3d3a36, 0.6);
    g.lineBetween(0, 128, 256, 128);
    g.lineBetween(128, 0, 128, 256);
  });

  tex(scene, "ground_glass", 256, 256, g => {
    speckle(g, 256, 0xcfa86a, [0xe3c488, 0xbb9358, 0xd8b678, 0x7fbf8e, 0x5aa078], 440, 23);
    g.fillStyle(0x8fe0a8, 0.55);
    for (let i = 0; i < 18; i++) {
      g.fillRect((i * 83) % 250, (i * 47) % 250, 4, 3);
    }
  });

  tex(scene, "ground_metal", 256, 256, g => {
    g.fillStyle(0x4a5560, 1);
    g.fillRect(0, 0, 256, 256);
    g.lineStyle(2, 0x2b333b, 1);

    for (let i = 0; i <= 256; i += 64) {
      g.lineBetween(i, 0, i, 256);
      g.lineBetween(0, i, 256, i);
    }

    g.fillStyle(0x6a7886, 1);
    for (let y = 0; y < 256; y += 64) {
      for (let x = 0; x < 256; x += 64) {
        g.fillRect(x + 6, y + 6, 3, 3);
        g.fillRect(x + 55, y + 55, 3, 3);
      }
    }

    g.fillStyle(0x30e0ff, 0.35);
    g.fillRect(0, 62, 256, 3);
    g.fillRect(126, 0, 3, 256);
  });

  // ---------- Metrópolis Caída ----------
  tex(scene, "tower_a", 220, 560, g =>
    tower(g, 220, 560, { x0: 30, x1: 190, top: 90, jag: 50, cols: 5, seed: 31, color: 0x58544e, accent: 0x30e0ff }));
  tex(scene, "tower_b", 250, 460, g =>
    tower(g, 250, 460, { x0: 24, x1: 226, top: 80, jag: 40, cols: 6, seed: 32, color: 0x4c4d52, accent: 0xff2d8a }));
  tex(scene, "tower_c", 200, 640, g =>
    tower(g, 200, 640, { x0: 36, x1: 164, top: 70, jag: 70, cols: 4, seed: 33, color: 0x615a52, accent: 0xe8a83a }));

  tex(scene, "billboard", 150, 220, g => {
    shadow(g, 150, 220, 0.5);
    g.fillStyle(0x2a2d34, 1);
    g.fillRect(68, 122, 14, 90);
    g.fillStyle(0x1a1d24, 1);
    g.fillRect(8, 18, 134, 108);
    g.fillStyle(0x0d3a46, 1);
    g.fillRect(14, 24, 122, 96);

    g.fillStyle(0x30e0ff, 0.9);
    halfDisc(g, 75, 70, 26, true);
    g.fillStyle(0xff2d8a, 0.9);
    halfDisc(g, 75, 76, 26, false);

    g.fillStyle(0x0d3a46, 1);
    g.fillRect(14, 44, 122, 5);
    g.fillRect(14, 88, 122, 3);
    g.fillStyle(0x1a1d24, 1);
    g.fillTriangle(110, 18, 142, 18, 142, 50);
    g.lineStyle(2, 0x30e0ff, 0.7);
    g.lineBetween(16, 100, 60, 112);
    g.lineBetween(90, 30, 120, 60);
  });

  tex(scene, "streetlight", 34, 140, g => {
    shadow(g, 34, 140, 0.6);
    g.fillStyle(0x3a3d44, 1);
    g.fillRect(14, 20, 5, 112);
    g.fillRect(14, 20, 18, 5);
    g.fillRect(28, 20, 4, 12);
    g.fillStyle(0x6b6f78, 1);
    g.fillRect(14, 20, 2, 112);
  });

  tex(scene, "car_burned", 124, 70, g => {
    shadow(g, 124, 70, 0.95);
    g.fillStyle(0x2b2523, 1);
    g.fillRect(8, 26, 108, 34);
    g.fillStyle(0x3a312d, 1);
    g.fillPoints([{ x: 28, y: 26 }, { x: 44, y: 8 }, { x: 88, y: 8 }, { x: 102, y: 26 }], true);
    g.fillStyle(0x0c0d10, 1);
    g.fillRect(48, 12, 16, 12);
    g.fillRect(68, 12, 16, 12);
    g.fillStyle(0x15151a, 1);
    g.fillCircle(30, 60, 10);
    g.fillCircle(94, 60, 10);
    g.fillStyle(0x8a3d1e, 1);
    g.fillRect(8, 26, 108, 4);
    g.fillRect(14, 44, 18, 4);
    g.fillStyle(0x30e0ff, 0.6);
    g.fillRect(100, 34, 12, 4);
  });

  tex(scene, "metro", 180, 140, g => {
    shadow(g, 180, 140, 0.9);
    g.fillStyle(0x6a665f, 1);
    g.fillRect(14, 40, 152, 90);
    g.fillStyle(0x8a857c, 1);
    g.fillRect(14, 40, 152, 10);
    g.fillStyle(0x0c0d10, 1);
    g.fillRect(52, 64, 76, 66);
    g.fillStyle(0x23252b, 1);

    for (let i = 0; i < 6; i++) g.fillRect(56 + i * 3, 70 + i * 10, 68 - i * 6, 8);

    g.fillStyle(0x1a1d24, 1);
    g.fillRect(70, 14, 40, 28);
    g.lineStyle(4, 0x30e0ff, 1);
    g.lineBetween(76, 36, 76, 20);
    g.lineBetween(76, 20, 90, 32);
    g.lineBetween(90, 32, 104, 20);
    g.lineBetween(104, 20, 104, 36);
    g.lineStyle(2, 0x7a3a22, 1);
    g.lineBetween(150, 40, 160, 24);
    g.lineBetween(30, 40, 24, 26);
  });

  tex(scene, "capsule", 110, 140, g => {
    shadow(g, 110, 140, 0.8);
    g.fillStyle(0x4a5560, 1);
    g.fillRect(18, 52, 74, 78);
    g.fillStyle(0x6a7886, 1);
    g.fillRect(18, 52, 74, 8);
    g.fillStyle(0x0f2a33, 1);
    g.fillRect(28, 64, 54, 56);
    g.fillStyle(0x30e0ff, 0.5);
    g.fillRect(34, 70, 42, 44);
    g.fillStyle(0x30e0ff, 0.9);
    g.fillRect(44, 80, 22, 4);
    g.fillStyle(0x2b333b, 1);
    g.fillPoints([{ x: 18, y: 52 }, { x: 4, y: 24 }, { x: 36, y: 14 }, { x: 52, y: 52 }], true);
    g.lineStyle(2, 0x2b333b, 1);
    g.lineBetween(40, 130, 28, 138);
    g.lineBetween(70, 130, 84, 138);
    g.fillStyle(0xc83a2a, 1);
    g.fillRect(22, 56, 5, 5);
  });

  tex(scene, "pillar", 90, 250, g => {
    shadow(g, 90, 250, 0.7);
    g.fillStyle(0x6a665f, 1);
    g.fillRect(26, 40, 38, 196);
    g.fillStyle(0x8a857c, 1);
    g.fillRect(26, 40, 8, 196);
    g.fillStyle(0x3d3a36, 1);
    g.fillRect(54, 40, 10, 196);
    g.fillStyle(0x55514b, 1);
    g.fillRect(4, 20, 82, 24);
    g.lineStyle(2, 0x7a3a22, 1);
    g.lineBetween(30, 20, 26, 4);
    g.lineBetween(60, 20, 66, 2);
  });

  tex(scene, "scorch", 130, 64, g => {
    g.fillStyle(0x000000, 0.28);
    g.fillEllipse(65, 32, 124, 56);
    g.fillStyle(0x000000, 0.3);
    g.fillEllipse(65, 32, 80, 34);
    g.lineStyle(2, 0x000000, 0.25);
    g.lineBetween(65, 32, 8, 10);
    g.lineBetween(65, 32, 122, 14);
    g.lineBetween(65, 32, 120, 56);
  });

  tex(scene, "wall_shadow", 96, 130, g => {
    shadow(g, 96, 130, 0.9);
    g.fillStyle(0x86807a, 1);
    g.fillRect(8, 14, 80, 108);
    g.fillStyle(0xa39d95, 1);
    g.fillRect(8, 14, 80, 8);
    g.fillStyle(0x1c1a19, 0.9);
    g.fillCircle(48, 52, 11);
    g.fillRect(36, 62, 24, 40);
    g.fillRect(28, 66, 8, 26);
    g.fillRect(60, 66, 8, 26);
    g.fillRect(38, 100, 8, 20);
    g.fillRect(50, 100, 8, 20);
    g.lineStyle(2, 0x3d3a36, 1);
    g.lineBetween(14, 14, 24, 40);
    g.lineBetween(80, 14, 70, 30);
  });

  // ---------- Desierto de Cristal ----------
  tex(scene, "crystal_a", 80, 100, g => {
    shadow(g, 80, 100, 0.8);
    const shard = (x, y, w, h, c1, c2) => {
      g.fillStyle(c1, 0.95);
      g.fillPoints([{ x, y: y + h }, { x: x + w * 0.2, y }, { x: x + w, y: y + h * 0.9 }], true);
      g.fillStyle(c2, 0.9);
      g.fillPoints([{ x: x + w * 0.2, y }, { x: x + w, y: y + h * 0.9 }, { x: x + w * 0.5, y: y + h }], true);
    };

    shard(8, 20, 28, 70, 0x6fe0a0, 0x2c8a5c);
    shard(26, 4, 30, 86, 0x9af0bc, 0x3aa070);
    shard(48, 30, 26, 60, 0x5ac890, 0x25704c);
  });

  tex(scene, "crystal_b", 56, 66, g => {
    shadow(g, 56, 66, 0.8);
    g.fillStyle(0x7fe8b0, 0.95);
    g.fillPoints([{ x: 8, y: 56 }, { x: 22, y: 6 }, { x: 46, y: 56 }], true);
    g.fillStyle(0x2c8a5c, 0.9);
    g.fillPoints([{ x: 22, y: 6 }, { x: 46, y: 56 }, { x: 30, y: 58 }], true);
  });

  tex(scene, "ferris", 320, 420, g => {
    shadow(g, 320, 420, 0.7);
    g.lineStyle(8, 0x5a4a3c, 1);
    g.lineBetween(110, 408, 160, 190);
    g.lineBetween(210, 408, 160, 190);
    g.lineStyle(6, 0x7a5a44, 1);
    g.strokeCircle(160, 190, 150);
    g.strokeCircle(160, 190, 100);
    g.lineStyle(3, 0x6a5040, 1);

    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      g.lineBetween(160, 190, 160 + Math.cos(a) * 150, 190 + Math.sin(a) * 150);

      if (i % 3 !== 1) {
        g.fillStyle(i % 2 ? 0x8a3d1e : 0x3a4a5a, 1);
        g.fillRect(160 + Math.cos(a) * 150 - 10, 190 + Math.sin(a) * 150 - 6, 20, 16);
      }
    }

    g.fillStyle(0x30e0ff, 0.6);
    g.fillCircle(160, 190, 8);
  });

  tex(scene, "drone_wreck", 116, 72, g => {
    shadow(g, 116, 72, 0.9);
    g.fillStyle(0x4a4f57, 1);
    g.fillEllipse(58, 42, 54, 28);
    g.fillStyle(0x2b2f35, 1);
    g.fillEllipse(58, 46, 40, 14);
    g.lineStyle(4, 0x5a5f68, 1);
    g.lineBetween(36, 38, 8, 22);
    g.lineBetween(80, 38, 108, 56);
    g.lineBetween(46, 30, 40, 10);
    g.fillStyle(0x6a6f78, 1);
    g.fillEllipse(8, 20, 22, 6);
    g.fillStyle(0xc83a2a, 1);
    g.fillRect(54, 36, 6, 4);
  });

  tex(scene, "signal_tower", 100, 440, g => {
    shadow(g, 100, 440, 0.6);
    g.lineStyle(5, 0x6b5a4d, 1);
    g.lineBetween(30, 430, 46, 60);
    g.lineBetween(70, 430, 54, 60);
    g.lineStyle(2, 0x8a7766, 1);

    for (let y = 420; y > 90; y -= 40) {
      const k = (420 - y) / 330;
      g.lineBetween(30 + 16 * k, y, 70 - 16 * k, y - 40);
      g.lineBetween(70 - 16 * k, y, 30 + 16 * k, y - 40);
    }

    g.lineStyle(4, 0x6b5a4d, 1);
    g.lineBetween(50, 60, 50, 14);
    g.fillStyle(0x8a7766, 1);
    g.fillEllipse(72, 100, 30, 14);
    g.fillEllipse(28, 150, 28, 12);
    g.fillStyle(0xff2d3a, 1);
    g.fillCircle(50, 12, 5);
    g.fillStyle(0xff2d3a, 0.3);
    g.fillCircle(50, 12, 11);
  });

  tex(scene, "tent", 130, 96, g => {
    shadow(g, 130, 96, 0.9);
    g.fillStyle(0x7a5a3c, 1);
    g.fillPoints([{ x: 10, y: 84 }, { x: 65, y: 12 }, { x: 120, y: 84 }], true);
    g.fillStyle(0x9a7450, 1);
    g.fillPoints([{ x: 65, y: 12 }, { x: 120, y: 84 }, { x: 70, y: 84 }], true);
    g.fillStyle(0x24201c, 1);
    g.fillPoints([{ x: 52, y: 84 }, { x: 65, y: 52 }, { x: 78, y: 84 }], true);
    g.fillStyle(0x4a5a6a, 1);
    g.fillRect(30, 60, 20, 14);
    g.lineStyle(2, 0x3a2d22, 1);
    g.lineBetween(65, 12, 65, 2);
  });

  tex(scene, "crate", 54, 46, g => {
    shadow(g, 54, 46, 0.9);
    g.fillStyle(0x6a5036, 1);
    g.fillRect(6, 10, 42, 30);
    g.lineStyle(2, 0x3a2d22, 1);
    g.strokeRect(6, 10, 42, 30);
    g.lineBetween(6, 10, 48, 40);
    g.lineBetween(48, 10, 6, 40);
  });

  tex(scene, "barrel", 40, 58, g => {
    shadow(g, 40, 58, 0.9);
    g.fillStyle(0x7a3a22, 1);
    g.fillRect(6, 10, 28, 40);
    g.fillStyle(0x9a4a2a, 1);
    g.fillRect(6, 10, 6, 40);
    g.fillStyle(0x3a2d22, 1);
    g.fillRect(6, 20, 28, 3);
    g.fillRect(6, 38, 28, 3);
    g.fillStyle(0xe8c23a, 1);
    g.fillTriangle(20, 22, 14, 34, 26, 34);
  });

  tex(scene, "campfire", 60, 50, g => {
    g.fillStyle(0xe8892a, 0.18);
    g.fillEllipse(30, 34, 60, 30);
    g.fillStyle(0x3a2d22, 1);
    g.fillRect(12, 36, 36, 5);
    g.fillRect(16, 32, 28, 4);
    g.fillStyle(0xe8892a, 1);
    g.fillTriangle(30, 10, 18, 34, 42, 34);
    g.fillStyle(0xffd23a, 1);
    g.fillTriangle(30, 20, 24, 34, 36, 34);
  });

  tex(scene, "container", 170, 96, g => {
    shadow(g, 170, 96, 0.95);
    g.fillStyle(0x7a3a2a, 1);
    g.fillRect(8, 14, 154, 70);
    g.fillStyle(0x9a4a34, 1);
    g.fillRect(8, 14, 154, 8);
    g.lineStyle(2, 0x4a2418, 1);

    for (let x = 22; x < 160; x += 14) g.lineBetween(x, 22, x, 84);

    g.fillStyle(0x30e0ff, 0.8);
    g.fillRect(130, 30, 22, 8);
  });

  // ---------- Cañón del Impacto ----------
  tex(scene, "missile", 96, 320, g => {
    shadow(g, 96, 320, 0.6);
    g.fillStyle(0x6a6f78, 1);
    g.fillRect(30, 70, 36, 240);
    g.fillStyle(0x8a8f98, 1);
    g.fillRect(30, 70, 9, 240);
    g.fillStyle(0x3a3f46, 1);
    g.fillRect(56, 70, 10, 240);
    g.fillStyle(0xc83a2a, 1);
    g.fillPoints([{ x: 30, y: 70 }, { x: 48, y: 8 }, { x: 66, y: 70 }], true);
    g.fillStyle(0xe8e0d0, 1);
    g.fillRect(30, 110, 36, 12);
    g.fillRect(30, 200, 36, 8);
    g.fillStyle(0x3a3f46, 1);
    g.fillPoints([{ x: 30, y: 270 }, { x: 8, y: 312 }, { x: 30, y: 300 }], true);
    g.fillPoints([{ x: 66, y: 270 }, { x: 88, y: 312 }, { x: 66, y: 300 }], true);
    g.fillStyle(0x1c1a19, 0.6);
    g.fillEllipse(48, 300, 70, 14);
  });

  tex(scene, "clock", 76, 200, g => {
    shadow(g, 76, 200, 0.7);
    g.fillStyle(0x6a665f, 1);
    g.fillRect(22, 70, 32, 122);
    g.fillStyle(0x8a857c, 1);
    g.fillRect(22, 70, 7, 122);
    g.fillStyle(0xd8d2c4, 1);
    g.fillCircle(38, 44, 30);
    g.lineStyle(3, 0x3a3835, 1);
    g.strokeCircle(38, 44, 30);
    g.lineStyle(3, 0x1c1a19, 1);
    g.lineBetween(38, 44, 38, 22);
    g.lineBetween(38, 44, 54, 52);
    g.fillStyle(0x1c1a19, 1);
    g.fillCircle(38, 44, 3);
    g.lineStyle(2, 0x7a3a22, 1);
    g.lineBetween(22, 70, 16, 56);
  });

  tex(scene, "memorial", 210, 84, g => {
    shadow(g, 210, 84, 0.95);
    g.fillStyle(0x1c1d22, 1);
    g.fillRect(10, 20, 190, 52);
    g.fillStyle(0x2d2f36, 1);
    g.fillRect(10, 20, 190, 6);
    g.fillStyle(0x8a8f98, 1);

    for (let y = 32; y < 66; y += 12) {
      for (let x = 20; x < 192; x += 14) g.fillRect(x, y, 9, 5);
    }

    g.fillStyle(0xe8a83a, 0.9);
    g.fillRect(98, 8, 14, 12);
  });

  tex(scene, "guard_post", 170, 124, g => {
    shadow(g, 170, 124, 0.95);
    g.fillStyle(0x6a6a52, 1);
    g.fillRect(30, 30, 110, 70);
    g.fillStyle(0x84846a, 1);
    g.fillRect(30, 30, 110, 8);
    g.fillStyle(0x0c0d10, 1);
    g.fillRect(48, 50, 36, 22);
    g.fillStyle(0x30e0ff, 0.7);
    g.fillRect(52, 54, 28, 14);
    g.fillStyle(0xa8966a, 1);

    for (let x = 6; x < 160; x += 22) {
      g.fillRect(x, 96, 20, 14);
      g.fillRect(x + 6, 84, 16, 14);
    }

    g.lineStyle(3, 0x4a4f57, 1);
    g.lineBetween(120, 30, 120, 6);
    g.fillStyle(0xc83a2a, 1);
    g.fillRect(120, 6, 18, 10);
  });

  // ---------- Ruinas del Complejo ----------
  tex(scene, "lab_front", 340, 230, g => {
    shadow(g, 340, 230, 0.95);
    g.fillStyle(0x4c5560, 1);
    g.fillRect(14, 50, 312, 168);
    g.fillStyle(0x6a7886, 1);
    g.fillRect(14, 50, 312, 14);
    g.fillStyle(0x2b333b, 1);
    g.fillRect(14, 200, 312, 18);

    for (let x = 34; x < 300; x += 62) {
      g.fillStyle(0x0f2a33, 1);
      g.fillRect(x, 84, 44, 56);
      g.fillStyle(0x30e0ff, 0.45);
      g.fillRect(x + 4, 88, 36, 48);
    }

    g.fillStyle(0x0c0d10, 1);
    g.fillRect(150, 150, 40, 60);
    g.fillStyle(0xe8a83a, 1);
    g.fillRect(140, 28, 60, 16);
    g.fillStyle(0x30e0ff, 0.8);
    halfDisc(g, 170, 36, 8, true);
    g.fillStyle(0xff2d8a, 0.8);
    halfDisc(g, 170, 38, 8, false);
    g.lineStyle(3, 0x1c1d22, 1);
    g.lineBetween(250, 50, 280, 100);
    g.lineBetween(60, 170, 100, 200);
  });

  tex(scene, "server_rack", 68, 116, g => {
    shadow(g, 68, 116, 0.8);
    g.fillStyle(0x23272e, 1);
    g.fillRect(8, 10, 52, 94);
    g.fillStyle(0x3a3f48, 1);
    g.fillRect(8, 10, 52, 5);

    for (let y = 20; y < 98; y += 12) {
      g.fillStyle(0x15171c, 1);
      g.fillRect(14, y, 40, 8);
      g.fillStyle(y % 24 ? 0x30e0ff : 0xe8a83a, 1);
      g.fillRect(48, y + 2, 4, 3);
    }
  });

  tex(scene, "generator", 96, 84, g => {
    shadow(g, 96, 84, 0.9);
    g.fillStyle(0x6a7240, 1);
    g.fillRect(10, 24, 76, 48);
    g.fillStyle(0x8a9254, 1);
    g.fillRect(10, 24, 76, 7);
    g.fillStyle(0x23272e, 1);
    g.fillRect(22, 36, 24, 20);
    g.fillStyle(0xc83a2a, 1);
    g.fillCircle(66, 44, 8);
    g.fillStyle(0x4a4f57, 1);
    g.fillRect(60, 8, 8, 18);
  });

  // ---------- Puertas de Arkadia ----------
  tex(scene, "gate", 520, 310, g => {
    shadow(g, 520, 310, 0.95);
    g.fillStyle(0x4a5560, 1);
    g.fillRect(10, 60, 500, 232);
    g.fillStyle(0x6a7886, 1);
    g.fillRect(10, 60, 500, 14);
    g.fillStyle(0x2b333b, 1);
    g.fillRect(10, 270, 500, 22);

    g.fillStyle(0x15181d, 1);
    g.fillCircle(260, 190, 100);
    g.lineStyle(8, 0x30e0ff, 1);
    g.strokeCircle(260, 190, 100);
    g.lineStyle(4, 0x30e0ff, 0.45);
    g.strokeCircle(260, 190, 112);
    g.lineStyle(6, 0x2b333b, 1);
    g.lineBetween(160, 190, 360, 190);
    g.lineBetween(260, 90, 260, 290);

    g.fillStyle(0x30e0ff, 0.9);
    halfDisc(g, 260, 190, 28, true);
    g.fillStyle(0xff2d8a, 0.9);
    halfDisc(g, 260, 194, 28, false);

    for (let x = 30; x < 120; x += 28) {
      g.fillStyle((x / 28) % 2 ? 0xe8c23a : 0x1c1d22, 1);
      g.fillRect(x, 248, 24, 14);
      g.fillRect(x + 360, 248, 24, 14);
    }

    g.fillStyle(0xe8c23a, 1);
    g.fillRect(200, 22, 120, 28);
    g.fillStyle(0x1c1d22, 1);
    g.fillRect(208, 28, 104, 16);
    g.fillStyle(0x3fdc72, 1);
    g.fillRect(212, 34, 20, 4);
  });

  tex(scene, "neon_pillar", 44, 230, g => {
    shadow(g, 44, 230, 0.7);
    g.fillStyle(0x30e0ff, 0.18);
    g.fillRect(2, 10, 40, 210);
    g.fillStyle(0x2b333b, 1);
    g.fillRect(12, 20, 20, 200);
    g.fillStyle(0x30e0ff, 1);
    g.fillRect(19, 24, 6, 192);
    g.fillStyle(0xffffff, 0.8);
    g.fillRect(21, 24, 2, 192);
  });

  tex(scene, "decon", 116, 156, g => {
    shadow(g, 116, 156, 0.9);
    g.fillStyle(0xd8dde4, 1);
    g.fillRect(14, 30, 88, 114);
    g.fillStyle(0xf2f5f8, 1);
    g.fillRect(14, 30, 88, 8);
    g.fillStyle(0x0f2a33, 1);
    g.fillRect(28, 50, 60, 70);
    g.fillStyle(0x3fdc72, 0.55);
    g.fillRect(32, 54, 52, 62);
    g.fillStyle(0xe8c23a, 1);
    g.fillTriangle(58, 8, 44, 30, 72, 30);
    g.fillStyle(0x1c1d22, 1);
    g.fillRect(56, 14, 4, 10);
  });
}
