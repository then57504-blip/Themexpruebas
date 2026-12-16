// Generador del mundo (no usa Phaser): devuelve datos puros para el mapa.
// Con full = true (solo el mapa grande) se añade todo el contenido ampliado.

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

// Chips totales de cada tipo de edificio (suma de todas sus salas).
// Tiene que coincidir con los chips definidos en interior.js
export const LOOT_BY_KIND = {
  house: 3, shop: 3, workshop: 3, office: 3, metro: 3, bunker: 3, lab: 3,
  hospital: 4, nexara: 7, bank: 3, barracks: 3, police: 3,
  gas: 2, motel: 2, church: 2, milbase: 5,
  cantina: 2, dronesh: 2, asamblea: 2, raid_hq: 3, market: 3, cave: 2, bunker_raid: 3,
  lazaro: 6, antesala: 2, taller: 3
};

// Nivel de cerradura de las puertas comunes (solo mapa grande).
// Los tipos que no están aquí tienen la puerta siempre abierta.
const PICK_LEVEL = {
  house: 1, shop: 1, workshop: 1, office: 1, police: 1,
  gas: 2, motel: 2, church: 2, milbase: 2,
  cantina: 3, dronesh: 3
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
  taller: { key: "b_workshop", w: 480, kind: "taller" },
  hospital: { key: "b_hospital", w: 800, kind: "hospital" },
  office_a: { key: "b_office_a", w: 560, kind: "office" },
  office_b: { key: "b_office_b", w: 520, kind: "office" },
  nexara: { key: "b_office_a", w: 560, kind: "nexara" },
  metro: { key: "b_metro", w: 520, kind: "metro" },
  bunker: { key: "b_bunker", w: 420, kind: "bunker" },
  lab: { key: "b_lab", w: 700, kind: "lab" },
  billboard: { key: "b_billboard", w: 300, kind: null },

  // Ciudad ampliada
  bank: { key: "b_bank", w: 480, kind: "bank" },
  barracks: { key: "b_barracks", w: 560, kind: "barracks" },
  police: { key: "b_police", w: 420, kind: "police" },

  // Desierto
  gas: { key: "b_gas", w: 420, kind: "gas" },
  motel: { key: "b_motel", w: 480, kind: "motel" },
  church: { key: "b_church", w: 380, kind: "church" },
  milbase: { key: "b_milbase", w: 700, kind: "milbase" },

  // Cañón
  cantina: { key: "b_cantina", w: 360, kind: "cantina" },
  dronesh: { key: "b_dronesh", w: 480, kind: "dronesh" },
  asamblea: { key: "b_asamblea", w: 360, kind: "asamblea" },
  raid_hq: { key: "b_raid_hq", w: 560, kind: "raid_hq" },
  market: { key: "b_market", w: 420, kind: "market" },
  cave: { key: "b_cave", w: 360, kind: "cave" },
  bunker_raid: { key: "b_bunker", w: 420, kind: "bunker_raid" },

  // Ruinas y Arkadia
  lazaro: { key: "b_lab", w: 700, kind: "lazaro" },
  control: { key: "b_control", w: 460, kind: "antesala" }
};

const TPL = {
  plaza: ["billboard", "metro", "billboard"],
  residencial: ["house_a", "house_b", "house_a"],
  comercial: ["shop", "taller", "pharmacy"],
  hospital: ["hospital", "pharmacy"],
  centro: ["office_a", "office_b"],
  centro2: ["nexara", "office_b"],
  militar: ["barracks", "police"],
  financiero: ["bank", "office_b"]
};

// Orden de las cuadras. El mapa chico solo usa las dos primeras.
const ORDER = ["plaza", "residencial", "comercial", "residencial",
  "militar", "hospital", "financiero", "centro2"];

// Camino principal después de la ciudad, en fracciones del mundo
const REST = [
  [0.5, 0.82], [0.6, 0.86], [0.75, 0.86], [0.86, 0.8], [0.94, 0.7], [0.94, 0.62],
  [0.92, 0.55], [0.84, 0.48], [0.7, 0.44], [0.56, 0.52], [0.44, 0.56],
  [0.34, 0.5], [0.28, 0.42], [0.27, 0.3], [0.2, 0.22], [0.24, 0.12],
  [0.38, 0.14], [0.52, 0.18], [0.66, 0.2], [0.74, 0.14], [0.84, 0.2],
  [0.92, 0.12], [0.95, 0.08]
];

const AW = 340;
const SW = 40;
const CITY_FRAC = 0.5;
const FINAL_FRAC = 0.62;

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

export function generateWorld({ w, h, seed = 7, full = false }) {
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
      const loot = LOOT_BY_KIND[b.kind] || 3;

      wallRect(left, y - D, x - GAP, y);
      wallRect(x + GAP, y - D, right, y);

      buildings.push({
        id: buildings.length, kind: b.kind, name, x, y, w: b.w, loot,
        lock: full && PICK_LEVEL[b.kind] ? { type: "pick", level: PICK_LEVEL[b.kind] } : null
      });

      lootTotal += loot;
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
  // gaps = false: sin pasos periódicos, solo el del camino (mapa grande)
  const ridge = (y, x0, x1, gaps = true) => {
    for (let x = x0; x <= x1; x += 86) {
      const yy = y + range(-14, 14);
      if (distRoad(x, yy) < 280) continue;
      if (gaps && x % 1800 < 320) continue;
      addDecor("rock_l", x, yy, true);
    }
  };

  ridge(h * (2 / 3), full ? 0 : 40, full ? w : w - 40, !full);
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

  // ===== FIN DE LA MITAD 1: pega la mitad 2 justo debajo, dentro de generateWorld =====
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

  // ---------- Contenido ampliado (solo mapa grande) ----------
  const extraPools = [];
  const extraCoins = [];
  const gates = [];

  const put = (key, p, solid = false) => {
    if (!nearSpecial(p.x, p.y, 120)) addDecor(key, p.x, p.y, solid);
  };

  // Cerca recta: colisión fina invisible y postes visibles
  const fenceLine = (x0, y0f, x1, y1f) => {
    if (Math.abs(y1f - y0f) < 1) wallRect(x0, y0f - 10, x1, y0f + 10);
    else wallRect(x0 - 10, y0f, x0 + 10, y1f);

    const len = Math.hypot(x1 - x0, y1f - y0f);

    for (let d = 0; d <= len; d += 100) {
      const t = d / len;
      addDecor("post", x0 + (x1 - x0) * t, y0f + (y1f - y0f) * t, false);
    }
  };

  if (full) {
    // ----- Desierto: compuerta del cañón (se abre desde el cuartel) -----
    {
      const a = path[cityPts.length + 4];
      const b = path[cityPts.length + 5];
      const tg = (a.y - h * (2 / 3)) / (a.y - b.y);
      const gp = seg(4, tg, 0);

      gates.push({ id: "mil", flag: "mil_open", x: gp.x, y: gp.y, w: 430, h: 70 });
      addDecor("wall", gp.x - 250, gp.y, true);
      addDecor("wall", gp.x + 250, gp.y, true);

      // Ningún punto de control puede quedar pegado a la compuerta
      for (const cp of checkpoints) {
        if (Math.hypot(cp.x - gp.x, cp.y - gp.y) < 260) cp.y = gp.y + 260;
      }
    }

    // ----- Desierto: caravana de autos destruidos -----
    for (let k = 0; k < 10; k++) {
      const side = k % 2 ? 1 : -1;

      put("car_burned", seg(2, 0.06 + k * 0.09, side * (210 + (k % 3) * 20)), true);
      if (k % 3 === 0) put("crate", seg(2, 0.1 + k * 0.09, side * 330), false);
    }

    for (const off of [-250, -320, 250, 320]) put("wall", seg(3, 0.03, off), true);
    put("barrel", seg(3, 0.03, -190), false);
    put("barrel", seg(3, 0.03, 190), false);
    put("wreck", seg(2, 0.97, 260), true);

    // ----- Desierto: cuartel militar destruido (obligatorio) -----
    const mb = seg(3, 0.35, -330);
    addBuilding("milbase", mb.x, mb.y);

    for (let k = 0; k < 6; k++) {
      put("scorch", { x: mb.x + range(-420, 420), y: mb.y + range(40, 260) }, false);
    }

    for (let k = 0; k < 4; k++) {
      put(k % 2 ? "wall" : "column", { x: mb.x + (k - 1.5) * 220, y: mb.y + 170 }, true);
    }

    put("drone_wreck", { x: mb.x - 520, y: mb.y + 60 }, false);
    put("drone_wreck", { x: mb.x + 540, y: mb.y + 90 }, false);

    // ----- Desierto: pueblo fantasma opcional -----
    const px0 = seg(1, 0.1, 0).x;
    const px1 = seg(1, 0.9, 0).x;
    const pY = seg(1, 0.5, 0).y + 700;

    placeRow(["gas", "motel", "church"], px0, px1, pY);

    for (let k = 0; k < 3; k++) {
      put("streetlight", { x: px0 + 200 + k * 560, y: pY + 140 }, false);
    }

    // Autos entre las puertas, para no tapar las entradas
    put("car_burned", { x: px0 + 588, y: pY + 200 }, true);
    put("car_burned", { x: px0 + 1180, y: pY + 200 }, true);

    // ----- Desierto: gran dron caído y cristales con chips -----
    const gi = seg(2, 0.5, -900);
    decor.push({ key: "drone_wreck", x: gi.x, y: gi.y, flip: false, scale: 4.5 });

    const nook = p => {
      put("crystal_a", p, true);
      put("crystal_b", { x: p.x + 70, y: p.y + 24 }, true);
      put("crystal_b", { x: p.x - 70, y: p.y + 24 }, true);

      for (let i = -1; i <= 1; i++) extraCoins.push({ x: p.x + i * 46, y: p.y + 60 });
    };

    nook(seg(3, 0.8, 700));
    nook(seg(2, 0.5, 1100));
    nook(seg(4, 0.3, 600));

    // ----- Cañón: campo de misiles saqueado -----
    for (let k = 0; k < 10; k++) {
      const s = k < 5 ? 5 : 6;
      put("missile", seg(s, 0.12 + (k % 5) * 0.19, (k % 2 ? 1 : -1) * (430 + (k % 3) * 90)), true);
    }

    put("container", seg(5, 0.5, 700), true);
    put("container", seg(5, 0.5, -760), true);
    put("container", seg(6, 0.4, 640), true);

    for (let k = 0; k < 8; k++) {
      put(k % 2 ? "crate" : "barrel", seg(5 + (k % 2), 0.1 + k * 0.1, (k % 2 ? -1 : 1) * (520 + k * 20)), false);
    }

    for (let k = 0; k < 6; k++) {
      put("scorch", seg(5 + (k % 2), 0.2 + k * 0.13, (k % 2 ? 1 : -1) * 300), false);
    }

    // ----- Cañón: puente roto y atajo peligroso -----
    const cm = seg(11, 0.5, 0);
    const gapA = cm.y;
    const gapB = cm.y + 950;
    const yFrom = h / 3 + 60;
    const yTo = (h * 2) / 3 - 60;
    let spanStart = null;

    const closeSpan = yEnd => {
      if (spanStart === null) return;

      wallRect(cm.x - 50, spanStart, cm.x + 50, yEnd);

      for (let y = spanStart; y <= yEnd; y += 70) {
        addDecor("rock_l", cm.x + range(-10, 10), y + 20, false);
      }

      spanStart = null;
    };

    for (let y = yFrom; y <= yTo; y += 40) {
      const open = Math.abs(y - gapA) < 230 || Math.abs(y - gapB) < 150;

      if (open) closeSpan(y);
      else if (spanStart === null) spanStart = y;
    }

    closeSpan(yTo);

    // El puente caído sella el paso del camino
    wallRect(cm.x - 60, gapA - 230, cm.x + 60, gapA + 230);

    for (let k = -1; k <= 1; k++) addDecor("car_burned", cm.x, gapA + k * 110, false);

    addDecor("wall", cm.x - 40, gapA - 190, false);
    addDecor("wall", cm.x + 40, gapA + 190, false);

    // Charcos tóxicos a los lados del atajo
    extraPools.push({ x: cm.x - 260, y: gapB - 90, rx: 90, ry: 60 });
    extraPools.push({ x: cm.x + 260, y: gapB + 90, rx: 90, ry: 60 });

    // ----- Cañón: ciudad de supervivientes hecha de chatarra -----
    const sx0 = seg(8, 0.9, 0).x;
    const sx1 = seg(8, 0.1, 0).x;
    const sy = seg(8, 0.1, 0).y - 320;

    placeRow(["cantina", "dronesh", "asamblea"], sx0, sx1, sy);

    const scrap = ["crate", "barrel", "container", "wreck", "campfire", "car_burned"];

    for (let k = 0; k < 16; k++) {
      addDecor(scrap[k % 6], range(sx0 - 80, sx1 + 80), sy + range(60, 330), false);
    }

    for (let x = sx0 + 80; x < sx1; x += 320) put("streetlight", { x, y: sy + 120 }, false);

    // ----- Cañón: bando de saqueadores y mercado exótico -----
    const rx0 = w * 0.8125;
    const rx1 = w * 0.913;
    const rY = h * 0.4306;

    placeRow(["raid_hq", "market"], rx0, rx1, rY);
    put("tower", { x: rx0 - 60, y: rY + 20 }, true);
    put("tower", { x: rx1 + 60, y: rY + 20 }, true);

    const loot = ["crate", "barrel", "container", "wreck"];

    for (let k = 0; k < 10; k++) {
      put(loot[k % 4], { x: range(rx0 - 50, rx1 + 50), y: rY + range(80, 320) }, false);
    }

    // ----- Cañón: cuevas refugio -----
    const c1 = seg(12, 0.4, 0);
    const c2 = seg(10, 0.5, 0);

    addBuilding("cave", c1.x - 520, c1.y + 120);
    addBuilding("cave", c2.x, c2.y + 430);

    // ----- Cañón: cementerio de drones -----
    for (let k = 0; k < 16; k++) {
      const p = seg(12, (k + 1) / 17, (k % 2 ? 1 : -1) * (300 + (k % 4) * 60));
      const key = k % 3 === 0 ? "wreck" : "drone_wreck";

      put(key, p, key === "wreck");
    }

    for (let k = 0; k < 4; k++) put("antenna", seg(12, (k + 1) / 5, (k % 2 ? 1 : -1) * 520), true);

    // ----- Ruinas: cercas, torres y edificios caídos -----
    const fx0 = w * 0.35;
    const fx1 = w * 0.56;
    const fy0 = h * 0.07;
    const fy1 = h * 0.23;

    const yAt = x => {
      for (let i = cityPts.length + 13; i < path.length - 1; i++) {
        const a = path[i];
        const b = path[i + 1];

        if (a.x !== b.x && (a.x - x) * (b.x - x) <= 0) {
          return a.y + (b.y - a.y) * ((x - a.x) / (b.x - a.x));
        }
      }

      return (fy0 + fy1) / 2;
    };

    const gwY = yAt(fx0);
    const geY = yAt(fx1);

    fenceLine(fx0, fy0, fx1, fy0);
    fenceLine(fx0, fy1, fx1, fy1);
    fenceLine(fx0, fy0, fx0, gwY - 260);
    fenceLine(fx0, gwY + 260, fx0, fy1);
    fenceLine(fx1, fy0, fx1, geY - 260);
    fenceLine(fx1, geY + 260, fx1, fy1);

    for (const [x, y] of [[fx0, fy0], [fx1, fy0], [fx0, fy1], [fx1, fy1]]) {
      addDecor("tower", x, y, true);
    }

    const cluster = (cx, cy) => {
      const keys = ["wall", "column", "wall_shadow", "wall", "column", "wreck", "debris"];

      for (const key of keys) {
        const p = { x: cx + range(-230, 230), y: cy + range(-130, 130) };

        if (distRoad(p.x, p.y) < 320) continue;

        if (key === "debris") addDecor(key, p.x, p.y, false);
        else if (isFree(p.x, p.y)) addDecor(key, p.x, p.y, true);
      }
    };

    for (const [fx, fy] of [[0.38, 0.09], [0.4, 0.2], [0.52, 0.1], [0.545, 0.215], [0.36, 0.2], [0.46, 0.215]]) {
      cluster(w * fx, h * fy);
    }

    // ----- Arkadia: puesto de control antes de la puerta -----
    const ca = seg(19, 0.5, 0);
    addBuilding("control", ca.x, ca.y - 350);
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
  addBuilding(full ? "bunker_raid" : "bunker", pb.x, pb.y - 240);

  // Ruinas del Complejo: laboratorio y generador
  const pl = seg(16, 0.5, 0);
  addBuilding(full ? "lazaro" : "lab", pl.x, pl.y - 270);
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

  pools.push(...extraPools);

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

  coins.push(...extraCoins);

  return {
    w, h, path, roadFrom, start, goal, checkpoints, obstacles, decor, coins, pools,
    avenues, blocks, buildings, lootTotal, xs, ys, cityW, distRoad, gates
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
