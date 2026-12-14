// Generador del mundo (no usa Phaser): devuelve datos puros para el mapa.
// Ciudad ordenada en cuadras, con edificios a escala y puertas que se pueden cruzar.

export const ZONE_NAMES = [
  "METRÓPOLIS CAÍDA",
  "DESIERTO DE CRISTAL",
  "CAÑÓN DEL IMPACTO",
  "RUINAS DEL COMPLEJO",
  "PUERTAS DE ARKADIA"
];

// [anchoX, altoY] de la caja de colisión de cada objeto sólido (sin escala)
export const SOLID = {
  rock_m: [58, 26], rock_l: [100, 42], column: [34, 24], wall: [62, 30],
  wreck: [100, 36], tower: [92, 32], antenna: [26, 20], car_burned: [100, 34],
  wall_shadow: [70, 24], crystal_a: [44, 20], crystal_b: [30, 16], ferris: [130, 34],
  signal_tower: [40, 22], tent: [96, 30], crate: [40, 22], barrel: [28, 18],
  container: [146, 40], missile: [50, 30], clock: [40, 24], memorial: [186, 30],
  server_rack: [52, 24], generator: [70, 34], neon_pillar: [26, 16],
  decon: [92, 32], gate: [430, 70]
};

// Escala de objetos para que se vean a tamaño del personaje
const SC = {
  car_burned: 2.2, streetlight: 2.2, tent: 1.8, crate: 1.6, barrel: 1.6, container: 1.5,
  wreck: 1.5, drone_wreck: 1.4, campfire: 1.5, server_rack: 1.4, generator: 1.4,
  column: 1.3, wall: 1.2, neon_pillar: 1.3, decon: 1.4, capsule: 1.3, antenna: 1.3, post: 1.3
};

// Edificios: textura (city-art.js), ancho y tipo de interior (null = sin puerta)
const BLD = {
  house_a: { key: "b_house_a", w: 380, kind: "house" },
  house_b: { key: "b_house_b", w: 380, kind: "house" },
  shop: { key: "b_shop", w: 360, kind: "shop" },
  pharmacy: { key: "b_pharmacy", w: 360, kind: "shop" },
  workshop: { key: "b_workshop", w: 480, kind: "workshop" },
  hospital: { key: "b_hospital", w: 800, kind: "hospital" },
  office_a: { key: "b_office_a", w: 560, kind: "office" },
  office_b: { key: "b_office_b", w: 520, kind: "office" },
  metro: { key: "b_metro", w: 520, kind: "metro" },
  bunker: { key: "b_bunker", w: 420, kind: "bunker" },
  lab: { key: "b_lab", w: 700, kind: "lab" },
  billboard: { key: "b_billboard", w: 300, kind: null }
};

const TPL = {
  plaza: ["billboard", "metro", "billboard"],
  residencial: ["house_a", "house_b", "house_a"],
  comercial: ["shop", "workshop", "pharmacy"],
  hospital: ["hospital", "pharmacy"],
  centro: ["office_a", "office_b"]
};

// Orden de las cuadras: fila sur (cerca del inicio) y luego la fila norte
const ORDER = ["plaza", "residencial", "comercial", "residencial",
  "comercial", "hospital", "centro", "centro"];

// Camino principal después de la ciudad, en fracciones del mundo
const REST = [
  [0.5, 0.82], [0.6, 0.86], [0.75, 0.86], [0.86, 0.8], [0.94, 0.7], [0.94, 0.62],
  [0.92, 0.55], [0.84, 0.48], [0.7, 0.44], [0.56, 0.52], [0.44, 0.56],
  [0.34, 0.5], [0.28, 0.42], [0.27, 0.3], [0.2, 0.22], [0.24, 0.12],
  [0.38, 0.14], [0.52, 0.18], [0.66, 0.2], [0.74, 0.14], [0.84, 0.2],
  [0.92, 0.12], [0.95, 0.08]
];

const AW = 340; // ancho de las avenidas
const SW = 40; // ancho de las aceras
const CITY_FRAC = 0.5; // ancho de la ciudad respecto al mundo
const FINAL_FRAC = 0.62; // donde empieza la zona final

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
  [["debris", 30, false, 0], ["scorch", 14, false, 0]],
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
    ["antenna", 3, true, 320], ["neon_pillar", 5, true, 300], ["wall", 6, true, 280],
    ["wreck", 3, true, 300], ["debris", 30, false, 0], ["sign", 4, false, 0],
    ["rock_s", 10, false, 0]
  ]
];

const POOLS = [2, 6, 8, 10, 8];

export function generateWorld({ w, h, seed = 7 }) {
  const rand = makeRng(seed);
  const range = (a, b) => a + rand() * (b - a);

  // ---------- Cuadrícula de la ciudad ----------
  const cityW = w * CITY_FRAC;
  const y0 = (h * 2) / 3;
  const yTop = y0 + 260;
  const yBot = h - 260;
  const nx = Math.floor((cityW - 400) / 1500) + 1;
  const ny = Math.floor((yBot - yTop) / 1100) + 1;
  const AWh = AW / 2;

  const xs = Array.from({ length: nx }, (_, i) =>
    Math.round(300 + (i * (cityW - 400)) / (nx - 1)));
  const ys = Array.from({ length: ny }, (_, j) =>
    Math.round(yTop + (j * (yBot - yTop)) / (ny - 1)));

  const X = i => xs[Math.min(i, nx - 1)];
  const Y = j => ys[Math.max(0, Math.min(j, ny - 1))];

  const avenues = [];

  for (const y of ys) avenues.push({ x: cityW / 2, y, w: cityW, h: AW });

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

  // Punto del camino a una fracción de su largo
  const at = f => {
    let d = Math.max(0, Math.min(1, f)) * total;

    for (let i = 0; i < segLen.length; i++) {
      if (segLen[i] === 0) continue;

      if (d <= segLen[i] || i === segLen.length - 1) {
        const t = Math.min(1, d / segLen[i]);
        const a = path[i];
        const b = path[i + 1];

        return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      }

      d -= segLen[i];
    }

    return { x: goal.x, y: goal.y };
  };

  // Punto en el tramo k de REST (t de 0 a 1), con un desplazamiento lateral
  const seg = (k, t, off = 0) => {
    const a = path[cityPts.length + k];
    const b = path[cityPts.length + k + 1];
    const l = Math.hypot(b.x - a.x, b.y - a.y);
    const dx = (b.x - a.x) / l;
    const dy = (b.y - a.y) / l;

    return {
      x: a.x + (b.x - a.x) * t - dy * off,
      y: a.y + (b.y - a.y) * t + dx * off
    };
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
  const buildings = [];
  const blocks = [];
  let lootTotal = 0;

  const markRow = (x, y, bw) => {
    for (let ox = -bw / 2; ox <= bw / 2; ox += CELL / 2) {
      occupied.add(cellKey(x + ox, y));
      occupied.add(cellKey(x + ox, y - CELL));
    }
  };

  const addDecor = (key, x, y, solid) => {
    const sc = SC[key] || 1;

    decor.push({ key, x, y, flip: rand() < 0.5, scale: sc });

    if (solid && SOLID[key]) {
      const bw = SOLID[key][0] * sc;
      const bh = SOLID[key][1] * sc;
      obstacles.push({ x, y: y - bh / 2, w: bw, h: bh });
      markRow(x, y, bw);
    }
  };

  const wallRect = (x0, y0b, x1, y1) => {
    if (x1 - x0 < 2 || y1 - y0b < 2) return;
    obstacles.push({ x: (x0 + x1) / 2, y: (y0b + y1) / 2, w: x1 - x0, h: y1 - y0b });
  };

  // Edificio con base en y; la puerta queda en el centro y se puede cruzar
  const addBuilding = (name, x, y) => {
    const b = BLD[name];
    const D = 56;
    const GAP = 70;
    const left = x - b.w / 2;
    const right = x + b.w / 2;

    decor.push({ key: b.key, x, y: y + 14, flip: false, scale: 1 });

    if (b.kind) {
      wallRect(left, y - D, x - GAP, y);
      wallRect(x + GAP, y - D, right, y);
      buildings.push({ id: buildings.length, kind: b.kind, name, x, y, w: b.w, loot: 3 });
      lootTotal += 3;
    } else {
      wallRect(left, y - D, right, y);
    }

    markRow(x, y, b.w);
    if (b.kind) noGo.push({ x, y: y + 100 });
  };

  // Fila de edificios alineados, con huecos iguales y cerrados con pared
  const placeRow = (names, bx0, bx1, y) => {
    const sum = names.reduce((s, n) => s + BLD[n].w, 0);
    const gap = Math.max(0, (bx1 - bx0 - sum) / (names.length + 1));
    let px = bx0;

    for (const n of names) {
      const bw = BLD[n].w;
      const left = px + gap;

      wallRect(px, y - 56, left, y);
      addBuilding(n, left + bw / 2, y);
      px = left + bw;
    }

    wallRect(px, y - 56, bx1, y);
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
  addDecor("capsule", start.x + 6, start.y - 16, false);

  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const bx0 = xs[i] + AWh + SW;
      const bx1 = xs[i + 1] - AWh - SW;
      const by0 = ys[j] + AWh + SW;
      const by1 = ys[j + 1] - AWh - SW;
      const tpl = TPL[ORDER[(i + (ny - 2 - j) * (nx - 1)) % ORDER.length]];

      placeRow(tpl, bx0, bx1, by1);

      // Paredes invisibles: el interior de la cuadra no se camina
      wallRect(bx0 - SW, by0 - SW, bx1 + SW, by0);
      wallRect(bx0 - SW, by0, bx0, by1);
      wallRect(bx1, by0, bx1 + SW, by1);

      blocks.push({ x0: bx0, y0: by0, x1: bx1, y1: by1 });
    }
  }

  const inBlock = (x, y) =>
    blocks.some(b => x > b.x0 - 45 && x < b.x1 + 45 && y > b.y0 - 45 && y < b.y1);

  // Farolas alternadas cada 300 px y autos estacionados cada 480 px
  for (const a of avenues) {
    const horiz = a.w > a.h;
    const len = horiz ? a.w : a.h;
    const from = horiz ? a.x - a.w / 2 : a.y - a.h / 2;

    for (let d = 150, s = 0; d < len - 100; d += 300, s++) {
      const side = s % 2 ? 1 : -1;
      const px = horiz ? from + d : a.x + side * (AWh + 20);
      const py = horiz ? a.y + side * (AWh + 20) : from + d;

      if (!nearSpecial(px, py, 160)) addDecor("streetlight", px, py, false);
    }

    if (horiz) {
      for (let d = 420, s = 0; d < len - 300; d += 480, s++) {
        const x = from + d;
        const y = a.y + (s % 2 ? 1 : -1) * (AWh - 70);

        if (xs.some(v => Math.abs(x - v) < 300)) continue;
        if (nearSpecial(x, y, 300)) continue;

        addDecor("car_burned", x, y, true);
      }
    }
  }

  // ---------- Barrio: casas, tienda y taller a lo largo del camino ----------
  const bA = seg(1, 0, 0);
  const bB = seg(2, 0, 0);
  const barrioY = bA.y - 280;

  placeRow(["house_a", "shop", "house_b", "workshop", "house_a"], bA.x + 40, bB.x - 40, barrioY);

  for (let x = bA.x + 200; x < bB.x - 100; x += 400) {
    addDecor("streetlight", x, bA.y - 150, false);
  }

  for (let k = 0; k < 3; k++) {
    addDecor("car_burned", bA.x + 400 + k * 640, bA.y + 150, true);
  }

  addBuilding("billboard", bA.x - 320, barrioY);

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
          if (z === 0 && inBlock(x, y)) continue;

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
  const place = (key, p, solid = true) => addDecor(key, p.x, p.y, solid);

  // Desierto de Cristal: campamento, torre de la señal, noria y convoy
  const camp = seg(0, 0.5, -430);
  addDecor("tent", camp.x - 150, camp.y, true);
  addDecor("tent", camp.x + 150, camp.y, true);
  addDecor("container", camp.x, camp.y - 190, true);
  addDecor("crate", camp.x - 70, camp.y + 130, true);
  addDecor("barrel", camp.x + 70, camp.y + 130, true);
  addDecor("campfire", camp.x, camp.y + 60, false);

  place("signal_tower", seg(3, 0.4, 520));
  place("ferris", seg(4, 0.5, -720));

  for (let k = 0; k < 6; k++) place("wreck", seg(3, 0.5 + k * 0.08, 230));

  // Cañón del Impacto: reloj detenido, memorial, misiles y el puesto 9
  place("clock", seg(9, 0.3, 330));
  place("memorial", seg(9, 0.7, -380));
  place("missile", seg(10, 0.3, 520));
  place("missile", seg(10, 0.7, -560));

  const pb = seg(7, 0.5, 0);
  addBuilding("bunker", pb.x, pb.y - 240);

  // Ruinas del Complejo: laboratorio con cápsulas y generador
  const pl = seg(16, 0.5, 0);
  addBuilding("lab", pl.x, pl.y - 270);
  place("generator", seg(16, 0.85, 330));

  // Puertas de Arkadia: pilares de neón, cabinas y la puerta
  for (let k = 0; k < 6; k++) {
    place("neon_pillar", seg(20, 0.3 + k * 0.12, 300));
    place("neon_pillar", seg(20, 0.3 + k * 0.12, -300));
  }

  place("decon", seg(20, 0.9, 480));
  place("decon", seg(20, 0.9, -480));

  addDecor("gate", goal.x, goal.y - 120, true);

  // ---------- Charcos tóxicos ----------
  const pools = [];

  for (let z = 0; z < 5; z++) {
    const [rx, ry, rw, rh] = zoneRect(z, w, h);
    const count = Math.max(z === 0 ? 0 : 1, Math.round((POOLS[z] * ((rw * rh) / 1e6)) / 8));

    for (let i = 0; i < count; i++) {
      for (let tries = 0; tries < 20; tries++) {
        const prx = range(60, 130);
        const pry = prx * range(0.55, 0.8);
        const x = range(rx + 200, rx + rw - 200);
        const y = range(ry + 220, ry + rh - 160);

        if (distRoad(x, y) < prx + 190) continue;
        if (nearSpecial(x, y, prx + 260)) continue;
        if (!isFree(x, y)) continue;
        if (z === 0 && (inBlock(x, y) || avenues.some(a =>
          Math.abs(x - a.x) < a.w / 2 + prx && Math.abs(y - a.y) < a.h / 2 + pry))) continue;

        pools.push({ x, y, rx: prx, ry: pry });
        occupied.add(cellKey(x, y));
        break;
      }
    }
  }

  // ---------- Chips de datos ----------
  const coins = [];
  const addCoin = (x, y) => {
    if (x < 80 || y < 80 || x > w - 80 || y > h - 80) return;
    if (!isFree(x, y) || inBlock(x, y)) return;
    if (pools.some(p => ((x - p.x) / (p.rx + 30)) ** 2 + ((y - p.y) / (p.ry + 30)) ** 2 < 1)) return;
    coins.push({ x, y });
  };

  const groups = Math.round(((w * h) / 1e6) * 1.2);

  for (let g = 0; g < groups; g++) {
    const sg = Math.floor(rand() * (path.length - 1));
    const a = path[sg];
    const b = path[sg + 1];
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
        coins.push({ x: a.x + (b.x - a.x) * t + k * 50, y: a.y + (b.y - a.y) * t });
      }
    }
  }

  return {
    w, h, path, roadFrom, start, goal, checkpoints, obstacles, decor, coins, pools,
    avenues, blocks, buildings, lootTotal, xs, ys, cityW, distRoad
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
