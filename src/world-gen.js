// Generador del mundo (no usa Phaser): devuelve datos puros para el mapa.
// Historia: la Metrópolis Caída (entrada), el Desierto de Cristal, el Cañón del Impacto,
// las Ruinas del Complejo y las Puertas de Arkadia (la ciudad subterránea).

export const ZONE_NAMES = [
  "METRÓPOLIS CAÍDA",
  "DESIERTO DE CRISTAL",
  "CAÑÓN DEL IMPACTO",
  "RUINAS DEL COMPLEJO",
  "PUERTAS DE ARKADIA"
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
  tower_a: [170, 56],
  tower_b: [200, 60],
  tower_c: [160, 54],
  billboard: [30, 18],
  car_burned: [100, 34],
  metro: [150, 40],
  pillar: [46, 24],
  wall_shadow: [70, 24],
  crystal_a: [44, 20],
  crystal_b: [30, 16],
  ferris: [130, 34],
  signal_tower: [40, 22],
  tent: [96, 30],
  crate: [40, 22],
  barrel: [28, 18],
  container: [146, 40],
  missile: [50, 30],
  clock: [40, 24],
  memorial: [186, 30],
  guard_post: [146, 38],
  lab_front: [300, 56],
  server_rack: [52, 24],
  generator: [70, 34],
  neon_pillar: [26, 16],
  decon: [92, 32],
  gate: [430, 70]
};

// Camino principal después de la ciudad, en fracciones del mundo
const REST = [
  [0.5, 0.82], [0.6, 0.86], [0.75, 0.86], [0.86, 0.8], [0.94, 0.7], [0.94, 0.62],
  [0.92, 0.55], [0.84, 0.48], [0.7, 0.44], [0.56, 0.52], [0.44, 0.56],
  [0.34, 0.5], [0.28, 0.42], [0.27, 0.3], [0.2, 0.22], [0.24, 0.12],
  [0.38, 0.14], [0.52, 0.18], [0.66, 0.2], [0.74, 0.14], [0.84, 0.2],
  [0.92, 0.12], [0.95, 0.08]
];

const AW = 260; // ancho de las avenidas

export function makeRng(seed) {
  let s = seed | 0;

  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CITY_FRAC = 0.42; // ancho de la ciudad respecto al mundo
const FINAL_FRAC = 0.62; // donde empieza la zona final

export function zoneAt(x, y, w, h) {
  if (y > h * (2 / 3)) return x < w * CITY_FRAC ? 0 : 1;
  if (y > h / 3) return 2;
  return x < w * FINAL_FRAC ? 3 : 4;
}

export function zoneRect(i, w, h) {
  const t = h / 3;

  if (i === 0) return [0, 2 * t, w * CITY_FRAC, t];
  if (i === 1) return [w * CITY_FRAC, 2 * t, w * (1 - CITY_FRAC), t];
  if (i === 2) return [0, t, w, t];
  if (i === 3) return [0, 0, w * FINAL_FRAC, t];
  return [w * FINAL_FRAC, 0, w * (1 - FINAL_FRAC), t];
}

// key, densidad por millón de px², solido, distancia mínima al camino
const DENSITY = [
  [
    ["debris", 45, false, 0], ["scorch", 22, false, 0], ["sign", 5, false, 0],
    ["bones", 2, false, 0], ["rock_s", 6, false, 0]
  ],
  [
    ["rock_m", 5, true, 260], ["rock_l", 2, true, 300], ["crystal_a", 9, true, 240],
    ["crystal_b", 14, true, 200], ["cactus", 5, false, 0], ["grass", 30, false, 0],
    ["bones", 9, false, 0], ["dune", 8, false, 0], ["rock_s", 18, false, 0],
    ["drone_wreck", 3, false, 0], ["sign", 2, false, 0], ["post", 3, false, 0]
  ],
  [
    ["rock_l", 14, true, 300], ["rock_m", 12, true, 260], ["missile", 3, true, 320],
    ["grass", 12, false, 0], ["bones", 8, false, 0], ["rock_s", 36, false, 0],
    ["sign", 2, false, 0], ["post", 3, false, 0], ["drone_wreck", 2, false, 0]
  ],
  [
    ["column", 12, true, 260], ["wall", 12, true, 280], ["wall_shadow", 4, true, 280],
    ["server_rack", 4, true, 300], ["generator", 2, true, 300], ["wreck", 3, true, 300],
    ["debris", 40, false, 0], ["post", 8, false, 0], ["sign", 6, false, 0],
    ["bones", 6, false, 0], ["rock_s", 12, false, 0]
  ],
  [
    ["tower_b", 1.5, true, 420], ["antenna", 3, true, 320], ["neon_pillar", 5, true, 300],
    ["wall", 6, true, 280], ["wreck", 3, true, 300], ["debris", 30, false, 0],
    ["sign", 4, false, 0], ["rock_s", 10, false, 0]
  ]
];

const POOLS = [3, 6, 8, 10, 8];

export function generateWorld({ w, h, seed = 7 }) {
  const rand = makeRng(seed);
  const range = (a, b) => a + rand() * (b - a);

  // ---------- Cuadrícula de la ciudad ----------
  const cityW = w * CITY_FRAC;
  const y0 = (h * 2) / 3;
  const yTop = y0 + 260;
  const yBot = h - 260;
  const nx = Math.floor((cityW - 400) / 900) + 1;
  const ny = Math.floor((yBot - yTop) / 900) + 1;

  const xs = Array.from({ length: nx }, (_, i) =>
    Math.round(300 + (i * (cityW - 400)) / (nx - 1)));
  const ys = Array.from({ length: ny }, (_, j) =>
    Math.round(yTop + (j * (yBot - yTop)) / (ny - 1)));

  const X = i => xs[Math.min(i, nx - 1)];
  const Y = j => ys[Math.max(0, Math.min(j, ny - 1))];

  const avenues = [];

  for (const y of ys) {
    avenues.push({ x: cityW / 2, y, w: cityW, h: AW });
  }

  for (const x of xs) {
    avenues.push({ x, y: (ys[0] + ys[ny - 1]) / 2, w: AW, h: ys[ny - 1] - ys[0] + AW });
  }

  // ---------- Camino principal ----------
  const cityPts = [
    [X(0), Y(ny - 1)], [X(1), Y(ny - 1)], [X(1), Y(ny - 2)],
    [X(3), Y(ny - 2)], [X(3), Y(1)], [X(nx - 1), Y(1)]
  ];

  const path = [
    ...cityPts.map(([x, y]) => ({ x, y })),
    ...REST.map(([fx, fy]) => ({ x: fx * w, y: fy * h }))
  ];

  const roadFrom = cityPts.length - 1;
  const start = { x: path[0].x, y: path[0].y };
  const goal = { x: path[path.length - 1].x, y: path[path.length - 1].y };

  const segLen = [];
  let total = 0;

  for (let i = 0; i < path.length - 1; i++) {
    const l = Math.hypot(path[i + 1].x - path[i].x, path[i + 1].y - path[i].y);
    segLen.push(l);
    total += l;
  }

  // Punto del camino a una fracción de su largo, con su dirección
  const at = f => {
    let d = Math.max(0, Math.min(1, f)) * total;

    for (let i = 0; i < segLen.length; i++) {
      if (segLen[i] === 0) continue;

      if (d <= segLen[i] || i === segLen.length - 1) {
        const t = Math.min(1, d / segLen[i]);
        const a = path[i];
        const b = path[i + 1];

        return {
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
          dx: (b.x - a.x) / segLen[i],
          dy: (b.y - a.y) / segLen[i]
        };
      }

      d -= segLen[i];
    }

    return { x: goal.x, y: goal.y, dx: 1, dy: 0 };
  };

  // Punto al lado del camino (off > 0 a la derecha de la marcha)
  const beside = (f, off) => {
    const p = at(f);

    return { x: p.x - p.dy * off, y: p.y + p.dx * off };
  };

  const checkpoints = [];

  for (let k = 1; k <= 7; k++) {
    const p = at(k / 8);
    checkpoints.push({ x: p.x, y: p.y });
  }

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
    decor.push({ key, x, y, flip: rand() < 0.5 });

    if (solid && SOLID[key]) {
      const [bw, bh] = SOLID[key];
      obstacles.push({ x, y: y - bh / 2, w: bw, h: bh });

      for (let ox = -bw / 2; ox <= bw / 2; ox += CELL / 2) {
        occupied.add(cellKey(x + ox, y));
      }
    }
  };

  // ---------- Cordilleras entre filas, con pasos ----------
  const ridge = (y, x0, x1) => {
    for (let x = x0; x <= x1; x += 86) {
      const yy = y + range(-14, 14);
      if (distRoad(x, yy) < 280) continue;
      if (x % 1800 < 320) continue;
      addDecor("rock_l", x, yy, true);
    }
  };

  ridge(h * (2 / 3), 40, w - 40);
  ridge(h / 3, 40, w - 40);

  for (const fx of [0.4, 0.55, 0.75]) {
    const x = fx * w;

    for (let y = h / 3 + 140; y < h * (2 / 3) - 140; y += 80) {
      if (distRoad(x, y) < 280) continue;
      if (y % 1100 < 300) continue;
      addDecor("rock_l", x + range(-12, 12), y, true);
    }
  }

  // ---------- Metrópolis Caída ----------
  const towerKeys = ["tower_a", "tower_b", "tower_c"];
  const half = AW / 2;

  // Capsula donde despiertas
  addDecor("capsule", start.x + 6, start.y - 16, false);

  for (let i = 0; i < nx - 1; i++) {
    for (let j = 0; j < ny - 1; j++) {
      const bx0 = xs[i] + half + 40;
      const bx1 = xs[i + 1] - half - 40;
      const by0 = ys[j] + half + 40;
      const by1 = ys[j + 1] - half - 40;
      const cx = (bx0 + bx1) / 2;
      const cy = (by0 + by1) / 2;

      const forceMetro = i === 0 && j === ny - 2;
      const plaza = forceMetro || rand() < 0.2;

      if (plaza) {
        if (forceMetro) addDecor("metro", cx, cy + 40, true);
        else addDecor("billboard", cx, cy + 30, true);

        for (let k = 0; k < 3; k++) {
          addDecor("scorch", range(bx0, bx1), range(by0 + 40, by1), false);
          addDecor("debris", range(bx0, bx1), range(by0 + 40, by1), false);
        }

        continue;
      }

      for (const fx of [0.18, 0.5, 0.82]) {
        for (const fy of [0.45, 0.95]) {
          if (rand() > 0.88) continue;

          const x = bx0 + (bx1 - bx0) * fx + range(-20, 20);
          const y = by0 + (by1 - by0) * fy + range(-20, 20);

          if (nearSpecial(x, y, 260)) continue;

          addDecor(towerKeys[Math.floor(rand() * 3)], x, y, true);
        }
      }

      // Muro con la sombra de alguien quemada en la pared
      if (rand() < 0.35) {
        addDecor("wall_shadow", range(bx0 + 40, bx1 - 40), by1, true);
      }
    }
  }

  // Autos quemados y farolas a lo largo de las avenidas
  const alongAvenue = (a, fn) => {
    if (a.w > a.h) {
      for (let x = a.x - a.w / 2 + 160; x < a.x + a.w / 2 - 100; x += 300) fn(x, a.y, "h");
    } else {
      for (let y = a.y - a.h / 2 + 160; y < a.y + a.h / 2 - 100; y += 300) fn(a.x, y, "v");
    }
  };

  for (const a of avenues) {
    alongAvenue(a, (x, y, dir) => {
      const side = rand() < 0.5 ? -1 : 1;
      const lat = side * (half - 36);
      const px = dir === "h" ? x : x + lat;
      const py = dir === "h" ? y + lat : y;

      if (nearSpecial(px, py, 220)) return;

      if (rand() < 0.3 && isFree(px, py)) addDecor("car_burned", px, py, true);
      else if (rand() < 0.5) {
        addDecor(
          "streetlight",
          dir === "h" ? x : x - side * (half + 12),
          dir === "h" ? y - side * (half + 12) : y,
          false
        );
      }
    });
  }

  // Anuncios holográficos rotos junto al camino de la ciudad
  for (const f of [0.03, 0.07, 0.12, 0.16]) {
    const p = beside(f, 330);
    if (!nearSpecial(p.x, p.y, 200)) addDecor("billboard", p.x, p.y, true);
  }

  // ---------- Objetos por zona ----------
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

  // ---------- Lugares de la historia ----------
  const landmark = (key, f, off, solid = true) => {
    const p = beside(f, off);
    addDecor(key, p.x, p.y, solid);
    return p;
  };

  // Desierto de Cristal: torre de la señal, noria, campamento y convoy
  landmark("signal_tower", 0.31, -480);
  landmark("ferris", 0.36, 620);

  const camp = beside(0.28, 420);
  addDecor("tent", camp.x - 90, camp.y, true);
  addDecor("tent", camp.x + 90, camp.y + 10, true);
  addDecor("container", camp.x, camp.y - 120, true);
  addDecor("crate", camp.x - 40, camp.y + 90, true);
  addDecor("barrel", camp.x + 30, camp.y + 100, true);
  addDecor("campfire", camp.x, camp.y + 40, false);

  for (let k = 0; k < 6; k++) {
    const p = beside(0.43 + k * 0.004, 190 + (k % 2) * 40);
    addDecor("wreck", p.x, p.y, true);
  }

  // Cañón del Impacto: reloj detenido, memorial, puesto y misiles
  landmark("clock", 0.55, 330);
  landmark("memorial", 0.58, -380);
  landmark("guard_post", 0.61, 300);
  landmark("missile", 0.57, 520);
  landmark("missile", 0.6, -560);

  // Ruinas del Complejo: laboratorio, cápsulas y servidores
  const lab = landmark("lab_front", 0.78, 460);
  landmark("generator", 0.79, -340);

  for (let k = 0; k < 12; k++) {
    addDecor("capsule", lab.x - 330 + k * 60, lab.y + 150 + (k % 2) * 6, false);
  }

  for (let k = 0; k < 4; k++) {
    addDecor("server_rack", lab.x + 230 + k * 64, lab.y - 40, true);
  }

  // Puertas de Arkadia: pilares de neón y cabinas
  for (let k = 0; k < 6; k++) {
    const f = 0.93 + k * 0.012;
    landmark("neon_pillar", f, 300);
    landmark("neon_pillar", f, -300);
  }

  landmark("decon", 0.955, 470);
  landmark("decon", 0.955, -470);

  // Puerta gigante de la meta
  addDecor("gate", goal.x, goal.y - 120, true);

  // ---------- Charcos tóxicos ----------
  const pools = [];

  for (let z = 0; z < 5; z++) {
    const [rx, ry, rw, rh] = zoneRect(z, w, h);
    const count = Math.max(1, Math.round((POOLS[z] * ((rw * rh) / 1e6)) / 8));

    for (let i = 0; i < count; i++) {
      for (let tries = 0; tries < 20; tries++) {
        const prx = range(60, 130);
        const pry = prx * range(0.55, 0.8);
        const x = range(rx + 200, rx + rw - 200);
        const y = range(ry + 220, ry + rh - 160);

        if (distRoad(x, y) < prx + 190) continue;
        if (nearSpecial(x, y, prx + 260)) continue;
        if (!isFree(x, y)) continue;

        // No dentro de las avenidas de la ciudad
        if (z === 0 && avenues.some(a =>
          Math.abs(x - a.x) < a.w / 2 + prx && Math.abs(y - a.y) < a.h / 2 + pry)) continue;

        pools.push({ x, y, rx: prx, ry: pry });
        occupied.add(cellKey(x, y));
        break;
      }
    }
  }

  // ---------- Monedas (chips de datos) ----------
  const coins = [];
  const addCoin = (x, y) => {
    if (x < 80 || y < 80 || x > w - 80 || y > h - 80) return;
    if (!isFree(x, y)) return;
    if (pools.some(p => ((x - p.x) / (p.rx + 30)) ** 2 + ((y - p.y) / (p.ry + 30)) ** 2 < 1)) return;
    coins.push({ x, y });
  };

  const groups = Math.round(((w * h) / 1e6) * 1.2);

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

  return {
    w, h, path, roadFrom, start, goal, checkpoints, obstacles, decor, coins, pools,
    avenues, cityW, distRoad
  };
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
  const gx = Math.floor(goal.x / step);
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
