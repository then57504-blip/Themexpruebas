// Personaje 64x112 px hecho a mano en pixel art, escrito como texto.
// Se guardan 3 vistas dibujadas (frente, espalda y derecha) con cada pixel marcado
// por pieza (cuerpo, piernas, brazos). Las animaciones se arman moviendo las piezas.
// La vista izquierda es la derecha reflejada. Los datos del dibujo están en hero-art.js.

import { PAL, OUTLINE, OUTLINE_DEFAULT, ART, PARTS } from "./hero-art.js";

export const HERO_W = 64;
export const HERO_H = 112;

const COUNTS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";

// Familias de color de claro a oscuro (para oscurecer el brazo lejano)
const SHADES = ["abcd", "efgh", "ijkl", "mnop", "qrst", "uvwx", "zABC", "DEFG", "HIJ"];

function darker(ch) {
  for (const group of SHADES) {
    const i = group.indexOf(ch);

    if (i >= 0) return group[Math.min(i + 1, group.length - 1)];
  }

  return ch;
}

// Letras de color (null = transparente)
function decodeArt(rows) {
  return rows.map(text => {
    const row = new Array(HERO_W).fill(null);
    let x = 0;

    for (let i = 0; i + 1 < text.length && x < HERO_W; i += 2) {
      const n = COUNTS.indexOf(text[i + 1]) + 1;

      for (let k = 0; k < n && x < HERO_W; k++) {
        row[x++] = text[i] === "." ? null : text[i];
      }
    }

    return row;
  });
}

// Número de pieza (0 = cuerpo)
function decodeParts(rows) {
  return rows.map(text => {
    const row = new Array(HERO_W).fill(0);
    let x = 0;

    for (let i = 0; i + 1 < text.length && x < HERO_W; i += 2) {
      const n = COUNTS.indexOf(text[i + 1]) + 1;

      for (let k = 0; k < n && x < HERO_W; k++) {
        row[x++] = text[i] === "." ? 0 : Number(text[i]);
      }
    }

    return row;
  });
}

const BASE = {};

for (const view of ["down", "up", "right"]) {
  const g = decodeArt(ART[view]);
  const p = decodeParts(PARTS[view]);
  const fill = [];

  // Pixeles de brazo que quedan dentro del torso: al moverse el brazo se rellenan
  for (let y = 0; y < HERO_H; y++) {
    let min = HERO_W;
    let max = -1;

    for (let x = 0; x < HERO_W; x++) {
      if (g[y][x] !== null && p[y][x] === 0) {
        if (x < min) min = x;
        if (x > max) max = x;
      }
    }

    for (let x = min + 1; x < max; x++) {
      if (g[y][x] !== null && (p[y][x] === 3 || p[y][x] === 4)) fill.push([x, y]);
    }
  }

  BASE[view] = { g, p, fill };
}

// Zonas de los brazos: [fila del hombro, fila de la mano]
const ARM_Y = {
  down: { 3: [29, 56], 4: [29, 52] },
  up: { 3: [31, 56], 4: [29, 56] },
  right: { 3: [29, 61] }
};

const farArm = ch => darker(ch);

// En la pierna lejana el parche de calavera se vuelve tela lisa
const farLeg = (ch, y) => (y < 82 && "HIJ".includes(ch) ? "x" : darker(ch));

const clamp01 = v => Math.max(0, Math.min(1, v));
const R = Math.round;

// Arma un fotograma moviendo las piezas según la pose
function compose(view, pose) {
  const B = BASE[view];
  const out = Array.from({ length: HERO_H }, () => new Array(HERO_W).fill(null));

  const put = (x, y, ch) => {
    if (x >= 0 && x < HERO_W && y >= 0 && y < HERO_H) out[y][x] = ch;
  };

  const lean = y => pose.lean * clamp01((60 - y) / 60);

  const bodyFn = (x, y) => [R(pose.bodyDx + lean(y)), pose.bodyDy];

  const legFn = foot => (x, y) => {
    const t = clamp01((y - 58) / 53);

    return [
      R(pose.bodyDx * (1 - t) + foot.dx * t),
      R(pose.bodyDy * (1 - t) + foot.dy * t)
    ];
  };

  const armFn = (hand, [sy, hy]) => (x, y) => {
    const t = clamp01((y - sy) / (hy - sy));

    return [R(pose.bodyDx + lean(y) + hand.dx * t), R(pose.bodyDy + hand.dy * t)];
  };

  // Dibuja una pieza; si se estira, repite el pixel para no dejar huecos
  const layer = (id, fn, shadeFn) => {
    for (let y = 0; y < HERO_H; y++) {
      for (let x = 0; x < HERO_W; x++) {
        const ch = B.g[y][x];

        if (ch === null || B.p[y][x] !== id) continue;

        const [dx, dy] = fn(x, y);
        const next = fn(x, y + 1);
        const gap = y + 1 + next[1] - (y + dy);
        const color = shadeFn ? shadeFn(ch, y) : ch;

        put(x + dx, y + dy, color);

        for (let k = 1; k < gap; k++) put(x + dx, y + dy + k, color);
      }
    }
  };

  if (view === "right") {
    // La pierna y el brazo lejanos son copias oscuras de los cercanos
    layer(2, legFn(pose.legA), farLeg);
    layer(3, armFn(pose.far, ARM_Y.right[3]), farArm);
    layer(2, legFn(pose.legB));
  } else {
    layer(1, legFn(pose.legA));
    layer(2, legFn(pose.legB));
  }

  for (const [x, y] of B.fill) {
    const [dx, dy] = bodyFn(x, y);
    put(x + dx, y + dy, "n");
  }

  layer(0, bodyFn);

  if (view === "right") {
    layer(3, armFn(pose.armA, ARM_Y.right[3]));
  } else {
    layer(3, armFn(pose.armA, ARM_Y[view][3]));
    layer(4, armFn(pose.armB, ARM_Y[view][4]));
  }

  return out;
}

function zero(view) {
  const far = view === "right" ? 7 : 0;

  return {
    bodyDx: 0,
    bodyDy: 0,
    lean: 0,
    legA: { dx: far, dy: 0 },
    legB: { dx: 0, dy: 0 },
    armA: { dx: 0, dy: 0 },
    armB: { dx: 0, dy: 0 },
    far: { dx: 0, dy: 0 }
  };
}

// Pose de cada fotograma. A: pierna/brazo 1 o 3, B: pierna/brazo 2 o 4
function poseOf(view, anim, i) {
  const p = zero(view);
  const side = view === "right";

  if (anim === "idle") {
    const sag = [0, 1, 1, 0][i];

    p.bodyDy = [0, -1, -1, 0][i];
    p.armA.dy = sag;
    p.armB.dy = sag;
    p.far.dy = sag;
  } else if (anim === "walk" || anim === "run") {
    const run = anim === "run";
    const th = (Math.PI * 2 * i) / 8;
    const s = Math.sin(th);
    const c = Math.cos(th);

    p.bodyDy = (run ? [0, 1, -2, -3, 0, 1, -2, -3] : [0, 1, 0, -1, 0, 1, 0, -1])[i];

    if (side) {
      const A = run ? 9 : 6;
      const L = run ? 9 : 5;
      const B = run ? 8 : 5;

      p.lean = run ? 3 : 1;
      p.legB = { dx: R(A * c), dy: -R(L * Math.max(0, -s)) };
      p.legA = { dx: -R(A * c), dy: -R(L * Math.max(0, s)) };
      p.armA = { dx: -R(B * c), dy: -R(1.5 * Math.abs(s)) };
      p.far = { dx: R(B * c), dy: -R(1.5 * Math.abs(s)) };
    } else {
      const L = run ? 7 : 5;
      const sw = run ? 3 : 2.5;

      p.bodyDx = R((run ? 1 : 0.8) * s);
      p.legA.dy = -R(L * Math.max(0, s));
      p.legB.dy = -R(L * Math.max(0, -s));

      if (view === "down") p.armA.dy = -R(sw * s);
      else p.armB.dy = R(sw * s);
    }
  } else if (anim === "hurt") {
    p.bodyDy = [2, 3, 1][i];
    p.bodyDx = [-2, -3, -1][i];

    if (side) {
      p.lean = [-4, -6, -2][i];
      p.armA.dx = [4, 6, 2][i];
      p.far.dx = [4, 6, 2][i];
    } else if (view === "down") {
      p.armA.dy = [-3, -5, -2][i];
    } else {
      p.armB.dy = [-3, -5, -2][i];
    }
  } else if (anim === "pickup") {
    p.bodyDy = [4, 9, 9, 4][i];

    if (side) {
      p.lean = [2, 4, 4, 2][i];
      p.armA = { dx: [2, 5, 5, 2][i], dy: [0, 3, 3, 0][i] };
      p.far = { dx: [2, 5, 5, 2][i], dy: [0, 3, 3, 0][i] };
    } else {
      const reach = [2, 4, 4, 2][i];

      if (view === "down") p.armA.dy = reach;
      else p.armB.dy = reach;
    }
  } else if (anim === "win") {
    const up = [0, -5, -9, -4][i];
    const feet = R(up * 0.6);
    const arms = [-3, -9, -12, -9][i];

    p.bodyDy = up;
    p.legA.dy = feet;
    p.legB.dy = feet;

    if (side) {
      p.armA.dy = arms;
      p.far.dy = arms;
    } else {
      p.armA.dy = arms;
      p.armB.dy = arms;
    }
  }

  return p;
}

// Animaciones: [nombre, cuadros, cuadros por segundo, repeticiones (-1 = siempre)]
export const HERO_ANIMS = [
  ["idle", 4, 3, -1],
  ["walk", 8, 10, -1],
  ["run", 8, 14, -1],
  ["hurt", 3, 10, 0],
  ["pickup", 4, 8, 0],
  ["win", 4, 6, -1]
];

export const HERO_DIRS = ["down", "up", "right", "left"];

const TOTAL_COLS = HERO_ANIMS.reduce((sum, a) => sum + a[1], 0);

function mirror(grid) {
  return grid.map(row => row.slice().reverse());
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

// Fotograma ya armado (cuadrícula de letras) de una dirección, animación y cuadro
export function heroFrame(dir, anim, i) {
  if (dir === "left") return mirror(compose("right", poseOf("right", anim, i)));

  return compose(dir, poseOf(dir, anim, i));
}

// Devuelve los pixeles RGBA de la hoja completa
export function buildHeroPixels() {
  const sheetW = HERO_W * TOTAL_COLS;
  const sheetH = HERO_H * HERO_DIRS.length;
  const data = new Uint8ClampedArray(sheetW * sheetH * 4);

  HERO_DIRS.forEach((dir, r) => {
    let col = 0;

    for (const [anim, count] of HERO_ANIMS) {
      for (let i = 0; i < count; i++) {
        paint(data, sheetW, col * HERO_W, r * HERO_H, heroFrame(dir, anim, i));
        col++;
      }
    }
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

  HERO_DIRS.forEach((dir, r) => {
    let col = 0;

    for (const [anim, count] of HERO_ANIMS) {
      for (let i = 0; i < count; i++) {
        canvas.add(`${dir}_${anim}_${i}`, 0, col * HERO_W, r * HERO_H, HERO_W, HERO_H);
        col++;
      }
    }
  });
}

// La pantalla de carga usa este nombre
export function loadHeroSheet(scene) {
  createHeroTextures(scene);
}

export function createHeroAnimations(scene) {
  for (const dir of HERO_DIRS) {
    for (const [anim, count, fps, repeat] of HERO_ANIMS) {
      const key = `hero_${dir}_${anim}`;

      if (scene.anims.exists(key)) continue;

      const frames = [];

      for (let i = 0; i < count; i++) {
        frames.push({ key: "hero_sheet", frame: `${dir}_${anim}_${i}` });
      }

      scene.anims.create({ key, frames, frameRate: fps, repeat });
    }
  }
    }
