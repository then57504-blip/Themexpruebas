// Interiores explorables con varias salas, puertas internas y llaves.
import { TouchControls } from "./touch-controls.js";
import { neonText } from "./ui-theme.js";
import { createInteriorTextures, FURN } from "./interior-art.js";
import { PARTY_NAME } from "./city-art.js";

const WALL = 190; // alto de la pared del fondo
const SPEED = 190;
const RUN_SPEED = 270;
const RUN_AFTER = 900;
const HERO_FEET = { w: 22, h: 14, offX: 21, offY: 96 };

// ---------- Datos de los interiores de una sola sala (los de siempre) ----------
const ROOMS = {
  house: {
    w: 1000, h: 720, floor: "int_wood", ft: 0xb89a7a, wt: 0xcdb89a,
    name: "CASA ABANDONADA", lore: "LA MESA SIGUE PUESTA PARA CUATRO"
  },
  shop: {
    w: 1100, h: 760, floor: "int_floor", ft: 0xcfd6da, wt: 0x9fb0bd,
    name: "TIENDA", lore: `LOS ESTANTES ESTÁN VACÍOS\n${PARTY_NAME} TE CUIDA, DICE EL CARTEL`
  },
  workshop: {
    w: 1200, h: 780, floor: "int_floor", ft: 0x77716a, wt: 0x7d766c,
    name: "TALLER", lore: "HERRAMIENTAS OXIDADAS\nNADIE VOLVIÓ POR ESE AUTO"
  },
  office: {
    w: 1100, h: 760, floor: "int_floor", ft: 0x55606e, wt: 0x4b5563,
    name: "OFICINAS DE NEXARA", lore: "EL PROYECTO LÁZARO NACIÓ EN ESTE EDIFICIO"
  },
  metro: {
    w: 1200, h: 700, floor: "int_floor", ft: 0x6a6a6a, wt: 0x58606a,
    name: "ESTACIÓN DE METRO", lore: "EL ÚLTIMO TREN SALIÓ ANTES DEL ATAQUE"
  },
  bunker: {
    w: 900, h: 620, floor: "int_floor", ft: 0x5c5c48, wt: 0x6a6a52,
    name: "PUESTO 9", lore: "UNA RADIO SIGUE ENCENDIDA"
  },
  lab: {
    w: 1300, h: 800, floor: "int_floor", ft: 0x5a7080, wt: 0x44525e,
    name: "LABORATORIO LÁZARO-3", lore: "DOCE CÁPSULAS. LA 07 ERA LA TUYA"
  }
};

// [objeto, x, y] como fracción del suelo (0 a 1)
const LAYOUT = {
  house: [
    ["rug", 0.74, 0.7], ["shelf", 0.1, 0.12], ["fridge", 0.24, 0.12], ["counter", 0.42, 0.12],
    ["bed", 0.76, 0.16], ["lamp", 0.92, 0.14], ["table", 0.28, 0.62], ["chair", 0.17, 0.66],
    ["chair", 0.39, 0.66], ["tv", 0.74, 0.46], ["sofa", 0.74, 0.88], ["plant", 0.93, 0.88]
  ],
  shop: [
    ["shelf_goods", 0.1, 0.1], ["shelf_goods", 0.3, 0.1], ["shelf_goods", 0.5, 0.1],
    ["shelf_goods", 0.7, 0.1], ["shelf_goods", 0.9, 0.1], ["shelf_goods", 0.18, 0.5],
    ["shelf_goods", 0.82, 0.5], ["counter_shop", 0.5, 0.6], ["crate", 0.07, 0.9],
    ["crate", 0.14, 0.9]
  ],
  workshop: [
    ["workbench", 0.14, 0.1], ["workbench", 0.38, 0.1], ["locker", 0.62, 0.1],
    ["locker", 0.72, 0.1], ["barrel", 0.92, 0.12], ["car_lift", 0.5, 0.6],
    ["toolbox", 0.22, 0.62], ["crate", 0.08, 0.9], ["crate", 0.92, 0.88]
  ],
  office: [
    ["terminal", 0.12, 0.1], ["terminal", 0.26, 0.1], ["lamp", 0.7, 0.1], ["rack_i", 0.92, 0.12],
    ["desk", 0.5, 0.5], ["sofa", 0.84, 0.78], ["plant", 0.08, 0.92], ["plant", 0.92, 0.94]
  ],
  metro: [
    ["stairs", 0.5, 0.1], ["terminal", 0.2, 0.14], ["terminal", 0.8, 0.14],
    ["turnstile", 0.34, 0.52], ["turnstile", 0.43, 0.52], ["turnstile", 0.57, 0.52],
    ["turnstile", 0.66, 0.52], ["bench", 0.12, 0.86], ["bench", 0.88, 0.86]
  ],
  bunker: [
    ["bunk", 0.14, 0.14], ["bunk", 0.34, 0.14], ["radio", 0.72, 0.14], ["locker", 0.9, 0.12],
    ["table", 0.5, 0.58], ["chair", 0.38, 0.62], ["chair", 0.62, 0.62], ["crate", 0.12, 0.88],
    ["crate", 0.2, 0.88], ["crate", 0.9, 0.84]
  ],
  lab: [
    ["capsule_i", 0.1, 0.14], ["capsule_i", 0.26, 0.14], ["capsule_i", 0.42, 0.14],
    ["capsule_i", 0.58, 0.14], ["capsule_i", 0.74, 0.14], ["capsule_i", 0.9, 0.14],
    ["desk", 0.3, 0.6], ["desk", 0.7, 0.6], ["rack_i", 0.06, 0.52], ["rack_i", 0.94, 0.52]
  ]
};

const WALLDECO = {
  house: [["int_window", 0.18], ["int_poster", 0.5], ["int_window", 0.82]],
  shop: [],
  workshop: [["int_poster", 0.5]],
  office: [["int_window", 0.25], ["int_poster", 0.5], ["int_window", 0.75]],
  metro: [["int_poster", 0.22], ["int_poster", 0.78]],
  bunker: [["int_poster", 0.5]],
  lab: []
};

const LOOT = {
  house: [[0.08, 0.5], [0.92, 0.5], [0.6, 0.94]],
  shop: [[0.06, 0.62], [0.94, 0.62], [0.3, 0.92]],
  workshop: [[0.06, 0.45], [0.94, 0.45], [0.7, 0.92]],
  office: [[0.08, 0.5], [0.92, 0.5], [0.3, 0.9]],
  metro: [[0.08, 0.4], [0.92, 0.4], [0.5, 0.92]],
  bunker: [[0.06, 0.5], [0.94, 0.4], [0.7, 0.9]],
  lab: [[0.06, 0.3], [0.94, 0.3], [0.5, 0.92]]
};

// ---------- Puertas ----------
// side "bottom": puerta de abajo. side "top": puerta en la pared del fondo.
// to: sala destino (null = salir al mapa). need: marca que hace falta tener.
const EXIT = { side: "bottom", fx: 0.5, to: null };
const back = to => ({ side: "bottom", fx: 0.5, to });
const up = (fx, to, label, extra = {}) => ({ side: "top", fx, to, label, ...extra });

const legacy = kind => ({
  start: "main",
  rooms: {
    main: {
      ...ROOMS[kind], layout: LAYOUT[kind], deco: WALLDECO[kind],
      loot: LOOT[kind], doors: [EXIT]
    }
  }
});

const single = room => ({ start: "main", rooms: { main: { doors: [EXIT], ...room } } });

// ---------- Variantes de casa (cada casa del mapa siempre usa la misma) ----------
const HOUSE_B = single({
  ...ROOMS.house, w: 800, h: 620, name: "APARTAMENTO", lore: "UN SOLO PLATO EN EL FREGADERO",
  layout: [
    ["rug", 0.5, 0.72], ["bed", 0.15, 0.14], ["shelf", 0.4, 0.12], ["fridge", 0.62, 0.12],
    ["counter", 0.84, 0.12], ["table", 0.5, 0.62], ["chair", 0.36, 0.64], ["chair", 0.64, 0.64],
    ["tv", 0.22, 0.5], ["lamp", 0.06, 0.9], ["plant", 0.93, 0.9]
  ],
  deco: [["int_window", 0.3], ["int_poster", 0.7]],
  loot: [[0.06, 0.5], [0.94, 0.5], [0.5, 0.94]]
});

const HOUSE_C = single({
  ...ROOMS.house, name: "CASA SAQUEADA", lore: "ALGUIEN LLEGÓ ANTES QUE TÚ",
  layout: [
    ["shelf", 0.1, 0.12], ["bed", 0.76, 0.16], ["crate", 0.3, 0.4], ["crate", 0.36, 0.44],
    ["barrel", 0.9, 0.5], ["rug", 0.3, 0.72], ["table", 0.58, 0.6], ["chair", 0.46, 0.66],
    ["sofa", 0.3, 0.9]
  ],
  deco: [["int_window", 0.2], ["int_window", 0.8]],
  loot: [[0.08, 0.55], [0.92, 0.8], [0.5, 0.94]]
});

const HOUSE_D = single({
  ...ROOMS.house, name: "CASA DEL INVENTOR", lore: "UN INVENTOR, NO UN SOLDADO",
  layout: [
    ["workbench", 0.2, 0.12], ["toolbox", 0.42, 0.14], ["shelf", 0.62, 0.12], ["bed", 0.86, 0.2],
    ["table", 0.3, 0.62], ["chair", 0.2, 0.66], ["chair", 0.4, 0.66], ["lamp", 0.92, 0.9],
    ["crate", 0.08, 0.9], ["barrel", 0.7, 0.9]
  ],
  deco: [["int_poster", 0.5]],
  loot: [[0.06, 0.5], [0.94, 0.5], [0.55, 0.94]]
});

// ---------- Hospital Cívico-Militar (3 salas) ----------
const HOSP = { floor: "int_floor", ft: 0xdfe9ee, wt: 0xcfe0e6 };

const HOSPITAL = {
  start: "lobby",
  rooms: {
    lobby: {
      ...HOSP, w: 1400, h: 860,
      name: "HOSPITAL CÍVICO-MILITAR", lore: "LOS SOLDADOS FUERON EVACUADOS PRIMERO",
      layout: [
        ["med_cabinet", 0.06, 0.08], ["desk", 0.5, 0.42], ["bench", 0.12, 0.6], ["bench", 0.12, 0.78],
        ["crate", 0.82, 0.55], ["crate", 0.9, 0.55], ["crate", 0.86, 0.64], ["radio", 0.86, 0.84],
        ["plant", 0.95, 0.94]
      ],
      deco: [["int_cross", 0.5]],
      loot: [[0.05, 0.93]],
      doors: [EXIT, up(0.22, "ward", "ALA CIVIL"), up(0.78, "militar", "ALA MILITAR")]
    },
    ward: {
      ...HOSP, w: 1400, h: 860,
      name: "ALA CIVIL", lore: "LAS CAMAS SIGUEN HECHAS",
      layout: [
        ["med_cabinet", 0.06, 0.08], ["xray", 0.84, 0.1], ["med_cabinet", 0.94, 0.08],
        ["hosp_bed", 0.14, 0.28], ["iv", 0.22, 0.28], ["hosp_bed", 0.3, 0.28], ["iv", 0.38, 0.28],
        ["hosp_bed", 0.46, 0.28], ["iv", 0.54, 0.28], ["hosp_bed", 0.62, 0.28],
        ["hosp_bed", 0.14, 0.58], ["iv", 0.22, 0.58], ["hosp_bed", 0.3, 0.58], ["iv", 0.38, 0.58],
        ["hosp_bed", 0.46, 0.58], ["iv", 0.54, 0.58], ["hosp_bed", 0.62, 0.58],
        ["desk", 0.86, 0.8], ["bench", 0.14, 0.92], ["plant", 0.95, 0.94]
      ],
      deco: [["int_window", 0.25], ["int_cross", 0.5], ["int_window", 0.75]],
      loot: [[0.78, 0.3], [0.3, 0.94]],
      doors: [back("lobby")]
    },
    militar: {
      floor: "int_floor", ft: 0x5c5c48, wt: 0x6a6a52, w: 1200, h: 800,
      name: "ALA MILITAR", lore: "ORDEN 14: EVACUAR PRIMERO AL PERSONAL ARMADO",
      layout: [
        ["bunk", 0.14, 0.3], ["bunk", 0.14, 0.58], ["bunk", 0.34, 0.3], ["bunk", 0.34, 0.58],
        ["radio", 0.5, 0.12], ["locker", 0.62, 0.12], ["locker", 0.72, 0.12], ["terminal", 0.9, 0.14],
        ["crate", 0.8, 0.6], ["crate", 0.88, 0.6], ["table", 0.7, 0.82]
      ],
      deco: [["int_poster", 0.3], ["int_poster", 0.7]],
      loot: [[0.94, 0.85]],
      doors: [back("lobby")]
    }
  }
};

// ---------- Oficinas centrales de Nexara (con laboratorio secreto) ----------
const NEX = { floor: "int_floor", ft: 0x55606e, wt: 0x4b5563 };
const LABF = { floor: "int_floor", ft: 0x44525e, wt: 0x2c3640 };

const NEXARA = {
  start: "lobby",
  rooms: {
    lobby: {
      ...NEX, w: 1100, h: 760,
      name: "NEXARA - RECEPCIÓN", lore: "EL DIRECTORIO MARCA UN PISO RESTRINGIDO: SUBSUELO",
      layout: [
        ["terminal", 0.12, 0.1], ["desk", 0.5, 0.45], ["rack_i", 0.92, 0.12],
        ["sofa", 0.15, 0.8], ["plant", 0.06, 0.34], ["plant", 0.92, 0.9]
      ],
      deco: [["int_poster", 0.5]],
      loot: [[0.08, 0.55]],
      doors: [
        EXIT,
        up(0.3, "floor", "ESCALERAS"),
        up(0.7, "lab_a", "ASCENSOR", {
          need: "card_director", tint: 0x30e0ff,
          lock: "ACCESO RESTRINGIDO\nREQUIERE TARJETA DEL DIRECTOR"
        })
      ]
    },
    floor: {
      ...NEX, w: 1300, h: 800,
      name: "PISO DE OFICINAS", lore: "TODOS LOS CORREOS HABLAN DEL PROYECTO L",
      layout: [
        ["cubicle", 0.15, 0.45], ["cubicle", 0.4, 0.45], ["cubicle", 0.65, 0.45],
        ["cubicle", 0.15, 0.78], ["cubicle", 0.4, 0.78], ["cubicle", 0.65, 0.78],
        ["cabinet", 0.86, 0.12], ["cabinet", 0.94, 0.12], ["plant", 0.94, 0.92]
      ],
      deco: [["int_window", 0.5]],
      loot: [[0.06, 0.5]],
      doors: [back("lobby"), up(0.3, "juntas", "SALA DE JUNTAS"), up(0.7, "direccion", "DIRECCIÓN")]
    },
    juntas: {
      ...NEX, w: 1000, h: 700,
      name: "SALA DE JUNTAS", lore: "LA ÚLTIMA REUNIÓN DURÓ CUATRO MINUTOS",
      layout: [
        ["shelf", 0.12, 0.12], ["tv", 0.5, 0.12], ["shelf", 0.88, 0.12],
        ["chair", 0.3, 0.34], ["chair", 0.5, 0.34], ["chair", 0.7, 0.34],
        ["table", 0.3, 0.52], ["table", 0.5, 0.52], ["table", 0.7, 0.52],
        ["chair", 0.3, 0.74], ["chair", 0.5, 0.74], ["chair", 0.7, 0.74]
      ],
      deco: [["int_window", 0.3], ["int_window", 0.7]],
      loot: [[0.06, 0.6]],
      doors: [back("floor")]
    },
    direccion: {
      ...NEX, w: 900, h: 640,
      name: "DESPACHO DEL DIRECTOR", lore: "ÉL SABÍA LO QUE VENDRÍA",
      layout: [
        ["shelf", 0.12, 0.12], ["lamp", 0.3, 0.12], ["safe", 0.88, 0.12],
        ["rug", 0.5, 0.72], ["desk", 0.5, 0.4], ["sofa", 0.2, 0.8], ["plant", 0.92, 0.9]
      ],
      deco: [["int_window", 0.45], ["int_poster", 0.7]],
      loot: [[0.06, 0.55]],
      items: [{ id: "card_director", fx: 0.88, fy: 0.36, msg: "TARJETA DEL DIRECTOR OBTENIDA" }],
      doors: [back("floor")]
    },
    lab_a: {
      ...LABF, w: 1300, h: 700,
      name: "NEXARA - SUBSUELO", lore: "AQUÍ ABAJO NO CONSTA EN NINGÚN DIRECTORIO",
      layout: [
        ["rack_i", 0.06, 0.4], ["rack_i", 0.94, 0.4], ["terminal", 0.2, 0.15], ["terminal", 0.8, 0.15],
        ["bench", 0.25, 0.8], ["bench", 0.75, 0.8]
      ],
      deco: [],
      loot: [[0.08, 0.92]],
      doors: [back("lobby"), up(0.5, "lab_b", "PRUEBAS")]
    },
    lab_b: {
      ...LABF, w: 1300, h: 800,
      name: "SALA DE PRUEBAS", lore: "REGISTRO 07: SUJETO TRASLADADO A LÁZARO-3",
      layout: [
        ["capsule_i", 0.1, 0.14], ["capsule_i", 0.3, 0.14], ["capsule_i", 0.5, 0.14],
        ["capsule_i", 0.7, 0.14], ["capsule_i", 0.9, 0.14],
        ["desk", 0.3, 0.6], ["desk", 0.7, 0.6], ["rack_i", 0.06, 0.5], ["rack_i", 0.94, 0.5]
      ],
      deco: [],
      loot: [[0.5, 0.4], [0.08, 0.92]],
      doors: [back("lab_a")]
    }
  }
};

// Cada tipo de edificio tiene una o varias versiones; el id del edificio elige cuál.
const DEFS = {
  house: [legacy("house"), HOUSE_B, HOUSE_C, HOUSE_D],
  shop: [legacy("shop")],
  workshop: [legacy("workshop")],
  office: [legacy("office")],
  metro: [legacy("metro")],
  bunker: [legacy("bunker")],
  lab: [legacy("lab")],
  hospital: [HOSPITAL],
  nexara: [NEXARA]
};

export class InteriorScene extends Phaser.Scene {
  constructor() {
    super("InteriorScene");
  }

  init(data) {
    this.info = data;
  }

  // Si algo falla se ve el motivo en pantalla y se vuelve al mapa
  create() {
    try {
      this.build();
    } catch (e) {
      console.error(e);

      this.add.text(20, 20, "ERROR EN EL INTERIOR:\n" + (e && e.message ? e.message : e), {
        fontSize: "16px",
        color: "#ff6666",
        backgroundColor: "#000000",
        wordWrap: { width: 760 }
      }).setScrollFactor(0).setDepth(30000);

      this.time.delayedCall(8000, () => this.leave());
    }
  }

  build() {
    const kind = DEFS[this.info.kind] ? this.info.kind : "house";
    const list = DEFS[kind];
    const def = list[(this.info.id || 0) % list.length];
    const roomId = this.info.room && def.rooms[this.info.room] ? this.info.room : def.start;
    const room = def.rooms[roomId];
    const W = room.w;
    const H = room.h;

    this.from = this.scene.get(this.info.from);
    if (!this.from.flags) this.from.flags = new Set();
    this.flags = this.from.flags;

    this.def = def;
    this.roomId = roomId;
    this.room = room;
    this.size = { W, H };
    this.leaving = false;
    this.changing = false;
    this.sayUntil = 0;
    this.facing = "up";
    this.moveTime = 0;

    createInteriorTextures(this);

    this.cameras.main.setBackgroundColor("#000000");
    this.cameras.main.setBounds(0, 0, W, H);
    this.physics.world.setBounds(40, WALL + 6, W - 80, H - WALL - 36);

    // Suelo y paredes
    this.add.tileSprite(W / 2, (WALL + H) / 2, W, H - WALL, room.floor)
      .setTint(room.ft).setDepth(-100);
    this.add.tileSprite(W / 2, WALL / 2, W, WALL, "int_wall")
      .setTint(room.wt).setDepth(-99);
    this.add.rectangle(20, H / 2, 40, H, 0x15161a).setDepth(-98);
    this.add.rectangle(W - 20, H / 2, 40, H, 0x15161a).setDepth(-98);
    this.add.rectangle(W / 2, H - 12, W, 24, 0x15161a).setDepth(-98);

    for (const [key, fx] of room.deco || []) {
      this.add.image(40 + fx * (W - 80), WALL / 2 + 10, key).setDepth(-90);
    }

    // Puertas (la de salida, las de abajo y las de la pared del fondo)
    for (const d of room.doors) {
      const x = 40 + d.fx * (W - 80);

      if (d.side === "bottom") {
        this.add.image(x, H, "int_door").setOrigin(0.5, 1).setDepth(-97);
      } else {
        const img = this.add.image(x, WALL + 8, "int_door").setOrigin(0.5, 1).setDepth(-97);

        if (d.tint) img.setTint(d.tint);

        if (d.label) {
          neonText(this, x, 34, d.label, 10).setDepth(-80);
        }
      }
    }

    // Muebles alineados
    this.solids = this.physics.add.staticGroup();
    const floorH = H - WALL - 80;
    const at = (fx, fy) => ({ x: 40 + fx * (W - 80), y: WALL + 30 + fy * floorH });

    for (const [key, fx, fy] of room.layout) {
      const f = FURN[key];
      const p = at(fx, fy);
      const img = this.add.image(p.x, p.y, key).setOrigin(0.5, 1);

      if (f.cw > 0) {
        img.setDepth(p.y);

        const block = this.solids.create(p.x, p.y - f.ch / 2, "px", null, false);
        block.setVisible(false);
        block.setDisplaySize(f.cw, f.ch);
        block.refreshBody();
      } else {
        img.setDepth(-50);
      }
    }

    // Chips escondidos (el id de la sala principal no cambia, para no romper guardados)
    this.loot = [];

    (room.loot || []).forEach(([fx, fy], k) => {
      const id = roomId === "main" ? `i${this.info.id}_${k}` : `i${this.info.id}_${roomId}_${k}`;

      if (this.from.collected.has(id)) return;

      const p = at(fx, fy);
      const sprite = this.add.image(p.x, p.y - 20, "coin").setScale(3).setDepth(p.y);

      this.tweens.add({ targets: sprite, y: p.y - 30, duration: 700, yoyo: true, repeat: -1 });
      this.loot.push({ id, x: p.x, y: p.y, sprite });
    });

    // Objetos clave (tarjetas) que se guardan como marcas, no como chips
    this.items = [];

    for (const it of room.items || []) {
      if (this.flags.has(it.id)) continue;

      const p = at(it.fx, it.fy);
      const sprite = this.add.rectangle(p.x, p.y - 20, 34, 22, 0xe8c23a)
        .setStrokeStyle(2, 0xffffff).setDepth(p.y);

      this.tweens.add({ targets: sprite, y: p.y - 30, duration: 700, yoyo: true, repeat: -1 });
      this.items.push({ ...it, x: p.x, y: p.y, sprite });
    }

    // Personaje: aparece junto a la puerta por la que entraste
    const prev = this.info.fromRoom === undefined ? null : this.info.fromRoom;
    const entry = room.doors.find(d => d.to === prev) ||
      room.doors.find(d => d.side === "bottom") || room.doors[0];
    const ex = 40 + entry.fx * (W - 80);
    const sy = entry.side === "top" ? WALL + 150 : H - 150;

    this.shadow = this.add.image(ex, sy, "shadow").setAlpha(0.4);
    this.player = this.physics.add.sprite(ex, sy - 54, "hero_sheet", "up_idle_0");

    const body = this.player.body;
    body.setCollideWorldBounds(true);
    body.setSize(HERO_FEET.w, HERO_FEET.h, false);
    body.setOffset(HERO_FEET.offX, HERO_FEET.offY);

    this.physics.add.collider(this.player, this.solids);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    // Controles
    this.touch = new TouchControls(this);
    this.cursors = this.input.keyboard.createCursorKeys();

    const keys = Phaser.Input.Keyboard.KeyCodes;
    this.wasd = this.input.keyboard.addKeys({ up: keys.W, down: keys.S, left: keys.A, right: keys.D });
    this.shiftKey = this.input.keyboard.addKey(keys.SHIFT);
    this.escape = this.input.keyboard.addKey(keys.ESC);

    this.add.image(400, 225, "vignette").setScrollFactor(0).setDepth(9100);

    this.hud = neonText(this, 20, 20, "", 18, { originX: 0, originY: 0 })
      .setPadding(8).setBackgroundColor("#0b0b14").setScrollFactor(0).setDepth(20000);
    this.updateHud();

    const title = neonText(this, 400, 90, `${room.name}\n${room.lore}`, 14)
      .setPadding(12).setBackgroundColor("#0b0b14").setScrollFactor(0).setDepth(20100);

    this.tweens.add({
      targets: title, alpha: 0, delay: 3600, duration: 600, onComplete: () => title.destroy()
    });

    this.ignoreEscUntil = performance.now() + 400;
    this.exitLockUntil = performance.now() + 900;
  }

  updateHud() {
    this.hud.setText(`CHIPS ${this.from.coinCount}/${this.from.totalChips}`);
  }

  // Mensaje corto en pantalla
  say(text) {
    if (performance.now() < this.sayUntil) return;

    this.sayUntil = performance.now() + 2600;

    const t = neonText(this, 400, 330, text, 14)
      .setPadding(10).setBackgroundColor("#0b0b14").setScrollFactor(0).setDepth(20200);

    this.tweens.add({
      targets: t, alpha: 0, delay: 1800, duration: 600, onComplete: () => t.destroy()
    });
  }

  leave() {
    if (this.leaving) return;

    this.leaving = true;
    if (this.touch) this.touch.reset();
    this.scene.resume(this.info.from);
    this.scene.stop();
  }

  useDoor(d) {
    if (d.to === null) {
      this.leave();
      return;
    }

    if (d.need && !this.flags.has(d.need)) {
      this.say(d.lock || "LA PUERTA ESTÁ CERRADA");
      return;
    }

    this.changing = true;
    if (this.touch) this.touch.reset();
    this.scene.restart({ ...this.info, room: d.to, fromRoom: this.roomId });
  }

  update(time, delta) {
    if (this.leaving || this.changing || !this.player) return;

    if (Phaser.Input.Keyboard.JustDown(this.escape) && performance.now() > this.ignoreEscUntil) {
      this.leave();
      return;
    }

    const body = this.player.body;
    const touch = this.touch.pressed;
    const on = (...flags) => (flags.some(Boolean) ? 1 : 0);

    let dx = on(this.cursors.right.isDown, this.wasd.right.isDown, touch.right) -
      on(this.cursors.left.isDown, this.was
