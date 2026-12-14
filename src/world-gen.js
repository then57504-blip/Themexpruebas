// Generador del mundo (no usa Phaser): devuelve datos puros para el mapa.

export const ZONE_NAMES = [
  "ENTRADA",
  "DUNAS ABIERTAS",
  "CAÑÓN",
  "RUINAS",
  "ZONA FINAL"
];

// [anchoX, altoY] de la caja de colisión de cada objeto sólido (centrada en la base)
export const SOLID = {
  rock_m: [58, 26],
  rock_l: [100, 42],
  column: [34, 24],
  wall: [62, 30],
  wreck: [100, 36],
  tower: [92, 32],
  antenna: [26, 20],
  shelter: [250, 60]
};

// Camino principal en fracciones del mundo
const PATH = [
  [0.04, 0.95], [0.15, 0.88], [0.25, 0.8], [0.38, 0.78], [0.5, 0.82],
  [0.6, 0.86], [0.75, 0.86], [0.86, 0.8], [0.94, 0.7], [0.94, 0.62],
  [0.92, 0.55], [0.84, 0.48], [0.7, 0.44], [0.56, 0.52], [0.44, 0.56],
  [0.34, 0.5], [0.28, 0.42], [0.27, 0.3], [0.2, 0.22], [0.24, 0.12],
  [0.38, 0.14], [0.52, 0.18], [0.66, 0.2], [0.74, 0.14], [0.84, 0.2],
  [0.92, 0.12], [0.95, 0.08]
];

const CHECK_IDX = [4, 8, 12, 16, 20, 23];

export function makeRng(seed) {
  let s = seed | 0;

  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function zoneAt(x, y, w, h) {
  if (y > h * (2 / 3)) return x < w / 3 ? 0 : 1;
  if (y > h / 3) return 2;
  return x < w * (2 / 3) ? 3 : 4;
}

export function zoneRect(i, w, h) {
  const t = h / 3;

  if (i === 0) return [0, 2 * t, w / 3, t];
  if (i === 1) return [w / 3, 2 * t, (2 * w) / 3, t];
  if (i === 2) return [0, t, w, t];
  if (i === 3) return [0, 0, (2 * w) / 3, t];
  return [(2 * w) / 3, 0, w / 3, t];
}

// key, densidad por millón de px², solido, distancia mínima al camino
const DENSITY = [
  [
    ["rock_m", 7, true, 260], ["rock_l", 3, true, 300], ["cactus", 12, false, 0],
    ["grass", 55, false, 0], ["bones", 7, false, 0], ["post", 5, false, 0],
    ["sign", 3, false, 0], ["wreck", 1.5, true, 300], ["rock_s", 25, false, 0]
  ],
  [
    ["rock_m", 5, true, 260], ["rock_l", 2, true, 300], ["cactus", 14, false, 0],
    ["grass", 60, false, 0], ["bones", 10, false, 0], ["post", 3, false, 0],
    ["sign", 2, false, 0], ["dune", 9, false, 0], ["rock_s", 22, false, 0]
  ],
  [
    ["rock_l", 14, true, 300], ["rock_m", 12, true, 260], ["grass", 20, false, 0],
    ["bones", 8, false, 0], ["rock_s", 40, false, 0], ["sign", 2, false, 0],
    ["post", 3, false, 0]
  ],
  [
    ["column", 12, true, 260], ["wall", 14, true, 280], ["wreck", 4, true, 300],
    ["debris", 40, false, 0], ["post", 8, false, 0], ["sign", 6, false, 0],
    ["bones", 6, false, 0], ["grass", 14, false, 0], ["rock_s", 16, false, 0]
  ],
  [
    ["tower", 3, true, 380], ["antenna", 3, true, 320], ["wreck", 4, true, 300],
    ["wall", 8, true, 280], ["debris", 40, false, 0], ["sign", 4, false, 0],
    ["bones", 9, false, 0], ["post", 5, false, 0], ["rock_s", 14, false, 0]
  ]
];

const POOLS = [4, 6, 8, 12, 16];

export function generateWorld({ w, h, seed = 7 }) {
  const rand = makeRng(seed);
  const range = (a, b) => a + rand() * (b - a);

  const path = PATH.map(([fx, fy]) => ({ x: fx * w, y: fy * h }));
  const start = { x: path[0].x, y: path[0].y };
  const goal = { x: path[path.length - 1].x, y: path[path.length - 1].y };

  const checkpoints = CHECK_IDX
    .filter(i => i < path.length - 1)
    .map(i => ({ x: path[i].x, y: path[i].y }));

  const distRoad = (x, y) => {
    let best = Infinity;

    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i];
      const b = path[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const l2 = dx * dx + dy * dy || 1;
      let t = ((x - a.x) * dx + (y - a.y) * dy) / l2;
      t = Math.max(0, Math.min(1, t));
      const d = Math.hypot(x - (a.x + dx * t), y - (a.y + dy * t));
      if (d < best) best = d;
    }

    return best;
  };

  const noGo = [start, goal, ...checkpoints];
  const nearSpecial = (x, y, r) => noGo.some(p => Math.hypot(p.x - x, p.y - y) < r);

  const CELL = 90;
  const occupied = new Set();
  const cellKey = (x, y) => `${Math.floor(x / CELL)},${Math.floor(y / CELL)}`;
  const isFree = (x, y) => {
    const cx = Math.floor(x / CELL);
    const cy = Math.floor(y / CELL);

    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        if (occupied.has(`${cx + ox},${cy + oy}`)) return false;
      }
    }

    return true;
  };

  const obstacles = [];
  const decor = [];

  const addDecor = (key, x, y, solid) => {
    const item = { key, x, y, flip: rand() < 0.5 };
    decor.push(item);

    if (solid && SOLID[key]) {
      const [bw, bh] = SOLID[key];
      obstacles.push({ x, y: y - bh / 2, w: bw, h: bh });
      occupied.add(cellKey(x, y));
    }
  };

  // Cordilleras entre filas del mapa, con paso solo donde cruza el camino
  const ridge = (y, x0, x1) => {
    for (let x = x0; x <= x1; x += 86) {
      const yy = y + range(-14, 14);
      if (distRoad(x, yy) < 280) continue;
      addDecor("rock_l", x, yy, true);
    }
  };

  ridge(h * (2 / 3), 40, w - 40);
  ridge(h / 3, 40, w - 40);

  // Muros cruzados del cañón
  for (const fx of [0.4, 0.55, 0.75]) {
    const x = fx * w;

    for (let y = h / 3 + 140; y < h * (2 / 3) - 140; y += 80) {
      if (distRoad(x, y) < 280) continue;
      addDecor("rock_l", x + range(-12, 12), y, true);
    }
  }

  // Objetos por zona
  for (let z = 0; z < 5; z++) {
    const [rx, ry, rw, rh] = zoneRect(z, w, h);
    const area = (rw * rh) / 1e6;

    for (const [key, dens, solid, minRoad] of DENSITY[z]) {
      const count = Math.round(dens * area * (solid ? 1 : 0.6));

      for (let i = 0; i < count; i++) {
        for (let tries = 0; tries < 10; tries++) {
          const x = range(rx + 60, rx + rw - 60);
          const y = range(ry + 120, ry + rh - 60);

          if (nearSpecial(x, y, 240)) continue;

          if (solid) {
            if (distRoad(x, y) < minRoad) continue;
            if (!isFree(x, y)) continue;
          }

          addDecor(key, x, y, solid);
          break;
        }
      }
    }
  }

  // Zonas de peligro (charcos tóxicos)
  const pools = [];

  for (let z = 0; z < 5; z++) {
    const [rx, ry, rw, rh] = zoneRect(z, w, h);
    const count = Math.max(1, Math.round(POOLS[z] * ((rw * rh) / 1e6) / 8));

    for (let i = 0; i < count; i++) {
      for (let tries = 0; tries < 20; tries++) {
        const prx = range(60, 130);
        const pry = prx * range(0.55, 0.8);
        const x = range(rx + 200, rx + rw - 200);
        const y = range(ry + 220, ry + rh - 160);

        if (distRoad(x, y) < prx + 190) continue;
        if (nearSpecial(x, y, prx + 260)) continue;
        if (!isFree(x, y)) continue;

        pools.push({ x, y, rx: prx, ry: pry });
        occupied.add(cellKey(x, y));
        break;
      }
    }
  }

  // Monedas: grupos cerca del camino y en rincones
  const coins = [];
  const addCoin = (x, y) => {
    if (x < 80 || y < 80 || x > w - 80 || y > h - 80) return;
    if (!isFree(x, y)) return;
    if (pools.some(p => ((x - p.x) / (p.rx + 30)) ** 2 + ((y - p.y) / (p.ry + 30)) ** 2 < 1)) return;
    coins.push({ x, y });
  };

  const groups = Math.round((w * h) / 1e6 * 1.5);

  for (let g = 0; g < groups; g++) {
    const seg = Math.floor(rand() * (path.length - 1));
    const a = path[seg];
    const b = path[seg + 1];
    const t = rand();
    const bx = a.x + (b.x - a.x) * t + range(-700, 700);
    const by = a.y + (b.y - a.y) * t + range(-600, 600);
    const n = 4 + Math.floor(rand() * 3);
    const ang = rand() * Math.PI * 2;

    for (let i = 0; i < n; i++) {
      addCoin(bx + Math.cos(ang) * i * 46, by + Math.sin(ang) * i * 46);
    }
  }

  // Hilera de monedas sobre el camino
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);

    for (let d = 300; d < len - 200; d += 650) {
      const t = d / len;

      for (let k = -1; k <= 1; k++) {
        coins.push({
          x: a.x + (b.x - a.x) * t + k * 50,
          y: a.y + (b.y - a.y) * t
        });
      }
    }
  }

  // Refugio de la meta
  addDecor("shelter", goal.x, goal.y - 120, true);

  return { w, h, path, start, goal, checkpoints, obstacles, decor, coins, pools, distRoad };
}

// Comprueba que existe un recorrido libre de inicio a meta (pruebas)
export function reachable(world, step = 32, half = 14) {
  const { w, h, obstacles, start, goal } = world;
  const cols = Math.ceil(w / step);
  const rows = Math.ceil(h / step);
  const blocked = new Uint8Array(cols * rows);

  for (const o of obstacles) {
    const x0 = Math.max(0, Math.floor((o.x - o.w / 2 - half) / step));
    const x1 = Math.min(cols - 1, Math.floor((o.x + o.w / 2 + half) / step));
    const y0 = Math.max(0, Math.floor((o.y - o.h / 2 - 8) / step));
    const y1 = Math.min(rows - 1, Math.floor((o.y + o.h / 2 + 8) / step));

    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) blocked[y * cols + x] = 1;
    }
  }

  const sx = Math.floor(start.x / step);
  const sy = Math.floor(start.y / step);
  const gx = Math.floor((goal.x) / step);
  const gy = Math.floor((goal.y + 160) / step);

  const seen = new Uint8Array(cols * rows);
  const queue = [sy * cols + sx];
  seen[sy * cols + sx] = 1;

  for (let q = 0; q < queue.length; q++) {
    const cur = queue[q];
    const cx = cur % cols;
    const cy = (cur / cols) | 0;

    if (Math.abs(cx - gx) <= 2 && Math.abs(cy - gy) <= 2) return true;

    for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cx + ox;
      const ny = cy + oy;

      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;

      const idx = ny * cols + nx;

      if (seen[idx] || blocked[idx]) continue;

      seen[idx] = 1;
      queue.push(idx);
    }
  }

  return false;
                            }
