// Interiores explorables con varias salas, puertas internas, llaves y objetos clave.
import { TouchControls } from "./touch-controls.js";
import { neonText } from "./ui-theme.js";
import { createInteriorTextures, FURN } from "./interior-art.js";
import { PARTY_NAME } from "./city-art.js";

const WALL = 190;
const SPEED = 190;
const RUN_SPEED = 270;
const RUN_AFTER = 900;
const HERO_FEET = { w: 22, h: 14, offX: 21, offY: 96 };

// ---------- Interiores de una sola sala (los de siempre) ----------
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

// ---------- Estilos de suelo y pared ----------
const HOSP = { floor: "int_floor", ft: 0xdfe9ee, wt: 0xcfe0e6 };
const NEX = { floor: "int_floor", ft: 0x55606e, wt: 0x4b5563 };
const LABF = { floor: "int_floor", ft: 0x44525e, wt: 0x2c3640 };
const MIL = { floor: "int_floor", ft: 0x5c5c48, wt: 0x6a6a52 };
const CIV = { floor: "int_floor", ft: 0x8a8478, wt: 0x9a9284 };
const SCRAP = { floor: "int_floor", ft: 0x6a5a48, wt: 0x7a6a54 };
const CAVE = { floor: "int_floor", ft: 0x4a4540, wt: 0x34302c };
const WOOD = { floor: "int_wood", ft: 0xb89a7a, wt: 0xcdb89a };
const LAZ = { floor: "int_floor", ft: 0x5a7080, wt: 0x44525e };

// ---------- Variantes de casa ----------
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

// ---------- Hospital Cívico-Militar (4 chips) ----------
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
      ...MIL, w: 1200, h: 800,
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

// ---------- Oficinas de Nexara con laboratorio secreto (7 chips) ----------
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

// ===== FIN DE LA MITAD 1: pega la mitad 2 justo debajo =====
// ---------- Banco (3 chips) ----------
const BANK = {
  start: "hall",
  rooms: {
    hall: {
      ...CIV, w: 1200, h: 780,
      name: "BANCO CENTRAL", lore: "LAS FILAS SIGUEN EN PIE, SIN NADIE",
      layout: [
        ["counter_shop", 0.3, 0.3], ["counter_shop", 0.7, 0.3], ["bench", 0.2, 0.7],
        ["bench", 0.5, 0.7], ["bench", 0.8, 0.7], ["plant", 0.06, 0.92], ["plant", 0.94, 0.92]
      ],
      deco: [["int_poster", 0.5]],
      loot: [[0.06, 0.55]],
      doors: [
        EXIT, up(0.2, "oficinas", "OFICINAS"),
        up(0.8, "boveda", "BÓVEDA", {
          need: "key_bank", tint: 0xe8c23a, lock: "BÓVEDA CERRADA\nFALTA LA LLAVE DEL GERENTE"
        })
      ]
    },
    oficinas: {
      ...CIV, w: 1000, h: 700,
      name: "OFICINAS DEL BANCO", lore: "CUENTAS CONGELADAS UN DÍA ANTES DEL ATAQUE",
      layout: [
        ["desk", 0.3, 0.5], ["desk", 0.7, 0.5], ["cabinet", 0.1, 0.12], ["cabinet", 0.2, 0.12],
        ["terminal", 0.6, 0.12], ["plant", 0.94, 0.9]
      ],
      deco: [["int_window", 0.5]],
      loot: [[0.06, 0.7]],
      items: [{ id: "key_bank", fx: 0.9, fy: 0.3, msg: "LLAVE DE LA BÓVEDA OBTENIDA" }],
      doors: [back("hall")]
    },
    boveda: {
      ...LABF, w: 900, h: 640,
      name: "BÓVEDA", lore: "LAS CAJAS YA FUERON ABIERTAS DESDE ADENTRO",
      layout: [
        ["safe", 0.12, 0.12], ["safe", 0.3, 0.12], ["safe", 0.5, 0.12], ["safe", 0.7, 0.12],
        ["safe", 0.88, 0.12], ["crate", 0.2, 0.7], ["crate", 0.8, 0.7]
      ],
      deco: [],
      loot: [[0.5, 0.6]],
      doors: [back("hall")]
    }
  }
};

// ---------- Cuartel de la ciudad (3 chips) ----------
const BARRACKS = {
  start: "dorm",
  rooms: {
    dorm: {
      ...MIL, w: 1200, h: 780,
      name: "CUARTEL DE METRÓPOLIS", lore: "LAS CAMAS SIGUEN HECHAS. NADIE SE LLEVÓ NADA",
      layout: [
        ["bunk", 0.12, 0.3], ["bunk", 0.12, 0.6], ["bunk", 0.32, 0.3], ["bunk", 0.32, 0.6],
        ["locker", 0.6, 0.12], ["locker", 0.7, 0.12], ["table", 0.7, 0.7], ["chair", 0.6, 0.74],
        ["chair", 0.8, 0.74]
      ],
      deco: [["int_poster", 0.3], ["int_poster", 0.7]],
      loot: [[0.94, 0.9]],
      doors: [EXIT, up(0.25, "armeria", "ARMERÍA"), up(0.75, "radio", "RADIO")]
    },
    armeria: {
      ...MIL, w: 1000, h: 700,
      name: "ARMERÍA", lore: "LOS SOPORTES ESTÁN VACÍOS",
      layout: [
        ["gun_rack", 0.15, 0.12], ["gun_rack", 0.35, 0.12], ["gun_rack", 0.55, 0.12],
        ["locker", 0.78, 0.12], ["locker", 0.88, 0.12], ["crate", 0.2, 0.7], ["crate", 0.3, 0.7],
        ["barrel", 0.85, 0.8]
      ],
      deco: [],
      loot: [[0.6, 0.7]],
      doors: [back("dorm")]
    },
    radio: {
      ...MIL, w: 1000, h: 700,
      name: "SALA DE RADIO", lore: "LA ÚLTIMA TRANSMISIÓN PEDÍA REFUERZOS AL NORTE",
      layout: [
        ["radio", 0.2, 0.12], ["terminal", 0.4, 0.12], ["terminal", 0.6, 0.12], ["rack_i", 0.9, 0.12],
        ["desk", 0.5, 0.6], ["chair", 0.4, 0.68]
      ],
      deco: [["int_poster", 0.8]],
      loot: [[0.08, 0.8]],
      doors: [back("dorm")]
    }
  }
};

// ---------- Comisaría (3 chips) ----------
const POLICE = {
  start: "oficina",
  rooms: {
    oficina: {
      ...CIV, w: 1100, h: 760,
      name: "COMISARÍA", lore: "EXPEDIENTES SOBRE PERSONAS QUE DESAPARECIERON ANTES DEL ATAQUE",
      layout: [
        ["desk", 0.3, 0.5], ["desk", 0.7, 0.5], ["cabinet", 0.08, 0.12], ["cabinet", 0.18, 0.12],
        ["terminal", 0.5, 0.12], ["bench", 0.12, 0.88]
      ],
      deco: [["int_poster", 0.75]],
      loot: [[0.92, 0.85]],
      doors: [EXIT, up(0.5, "celdas", "CELDAS")]
    },
    celdas: {
      ...LABF, w: 1100, h: 700,
      name: "CELDAS", lore: "UNA DE LAS CELDAS ESTÁ ABIERTA DESDE ADENTRO",
      layout: [
        ["cell", 0.14, 0.12], ["cell", 0.38, 0.12], ["cell", 0.62, 0.12], ["cell", 0.86, 0.12],
        ["bench", 0.5, 0.7]
      ],
      deco: [],
      loot: [[0.14, 0.7], [0.88, 0.7]],
      doors: [back("oficina")]
    }
  }
};

// ---------- Desierto: gasolinera, motel e iglesia del pueblo fantasma ----------
const GAS = single({
  ...CIV, w: 1000, h: 680, name: "GASOLINERA", lore: "EL ÚLTIMO CLIENTE DEJÓ LA CAJA ABIERTA",
  layout: [
    ["shelf_goods", 0.15, 0.1], ["shelf_goods", 0.4, 0.1], ["fridge", 0.7, 0.12],
    ["counter_shop", 0.5, 0.55], ["crate", 0.1, 0.88], ["barrel", 0.92, 0.85]
  ],
  deco: [["int_poster", 0.85]],
  loot: [[0.06, 0.55], [0.9, 0.5]]
});

const MOTEL = {
  start: "lobby",
  rooms: {
    lobby: {
      ...WOOD, w: 900, h: 620,
      name: "MOTEL DEL CAMINO", lore: "EL LIBRO DE HUÉSPEDES TERMINA CON UNA FIRMA SIN NOMBRE",
      layout: [
        ["desk", 0.5, 0.35], ["sofa", 0.2, 0.8], ["plant", 0.92, 0.9], ["lamp", 0.08, 0.14]
      ],
      deco: [["int_window", 0.25], ["int_poster", 0.75]],
      loot: [[0.9, 0.55]],
      doors: [EXIT, up(0.5, "cuarto", "HABITACIÓN 6")]
    },
    cuarto: {
      ...WOOD, w: 800, h: 580,
      name: "HABITACIÓN 6", lore: "LA CAMA ESTÁ HECHA Y HAY UNA MALETA CERRADA",
      layout: [
        ["bed", 0.2, 0.18], ["tv", 0.7, 0.2], ["table", 0.6, 0.65], ["chair", 0.5, 0.7],
        ["lamp", 0.92, 0.14]
      ],
      deco: [["int_window", 0.5]],
      loot: [[0.08, 0.85]],
      doors: [back("lobby")]
    }
  }
};

const CHURCH = single({
  ...WOOD, w: 1000, h: 760, name: "IGLESIA", lore: "ALGUIEN SIGUE ENCENDIENDO VELAS",
  layout: [
    ["altar", 0.5, 0.14], ["pew", 0.28, 0.4], ["pew", 0.72, 0.4], ["pew", 0.28, 0.62],
    ["pew", 0.72, 0.62], ["pew", 0.28, 0.84], ["pew", 0.72, 0.84], ["plant", 0.06, 0.15],
    ["plant", 0.94, 0.15]
  ],
  deco: [["int_window", 0.2], ["int_cross", 0.5], ["int_window", 0.8]],
  loot: [[0.06, 0.6], [0.94, 0.6]]
});

// ---------- Desierto: cuartel militar destruido (5 chips, obligatorio) ----------
const MILBASE = {
  start: "barracones",
  rooms: {
    barracones: {
      ...MIL, w: 1400, h: 820,
      name: "CUARTEL 7 - DESTRUIDO", lore: "LA EXPLOSIÓN VINO DESDE ADENTRO",
      layout: [
        ["bunk", 0.1, 0.3], ["bunk", 0.1, 0.6], ["bunk", 0.3, 0.3], ["locker", 0.5, 0.12],
        ["locker", 0.6, 0.12], ["crate", 0.8, 0.5], ["crate", 0.88, 0.5], ["barrel", 0.9, 0.85],
        ["table", 0.6, 0.75]
      ],
      deco: [["int_poster", 0.25], ["int_poster", 0.75]],
      loot: [[0.06, 0.92]],
      doors: [
        EXIT, up(0.2, "armeria", "ARMERÍA"), up(0.5, "mando", "MANDO"),
        up(0.8, "sotano", "SÓTANO", {
          need: "card_mil", tint: 0xd63b3b, lock: "SÓTANO SELLADO\nREQUIERE TARJETA MILITAR"
        })
      ]
    },
    armeria: {
      ...MIL, w: 1000, h: 700,
      name: "ARMERÍA", lore: "TODO ESTÁ QUEMADO MENOS UNA TARJETA",
      layout: [
        ["gun_rack", 0.15, 0.12], ["gun_rack", 0.35, 0.12], ["locker", 0.78, 0.12],
        ["locker", 0.88, 0.12], ["crate", 0.2, 0.7], ["barrel", 0.85, 0.8]
      ],
      deco: [],
      loot: [[0.5, 0.7]],
      items: [{ id: "card_mil", fx: 0.5, fy: 0.4, msg: "TARJETA MILITAR OBTENIDA" }],
      doors: [back("barracones")]
    },
    mando: {
      ...MIL, w: 1200, h: 760,
      name: "SALA DE MANDO", lore: "EL REGISTRO DICE: EL CAÑÓN NO DEBE ABRIRSE",
      layout: [
        ["terminal", 0.2, 0.1], ["terminal", 0.4, 0.1], ["radio", 0.6, 0.12], ["rack_i", 0.9, 0.12],
        ["desk", 0.5, 0.55], ["chair", 0.4, 0.62], ["table", 0.2, 0.8]
      ],
      deco: [["int_poster", 0.8]],
      loot: [[0.06, 0.5], [0.94, 0.8]],
      doors: [back("barracones")]
    },
    sotano: {
      ...LABF, w: 1200, h: 720,
      name: "SÓTANO DE CONTROL", lore: "UNA PALANCA ABRE LA COMPUERTA DEL CAÑÓN",
      layout: [
        ["generator", 0.2, 0.2], ["rack_i", 0.8, 0.12], ["rack_i", 0.9, 0.12], ["terminal", 0.5, 0.12],
        ["crate", 0.15, 0.8], ["crate", 0.85, 0.8]
      ],
      deco: [],
      loot: [[0.5, 0.8]],
      items: [{ id: "mil_open", fx: 0.5, fy: 0.45, msg: "COMPUERTA DEL CAÑÓN DESBLOQUEADA" }],
      doors: [back("barracones")]
    }
  }
};

// ---------- Cañón: ciudad de supervivientes ----------
const CANTINA = single({
  ...SCRAP, w: 1000, h: 700, name: "CANTINA DE CHATARRA", lore: "AQUÍ SE CUENTAN LOS RUMORES DEL CAÑÓN",
  layout: [
    ["counter", 0.3, 0.14], ["barrel", 0.1, 0.14], ["table", 0.3, 0.6], ["chair", 0.2, 0.64],
    ["chair", 0.4, 0.64], ["table", 0.72, 0.6], ["chair", 0.62, 0.64], ["chair", 0.82, 0.64]
  ],
  deco: [["int_poster", 0.75]],
  loot: [[0.06, 0.9], [0.94, 0.9]]
});

const DRONESH = single({
  ...SCRAP, w: 1200, h: 780, name: "TALLER DE DRONES", lore: "REPARAN DRONES CAÍDOS PARA VENDERLOS",
  layout: [
    ["workbench", 0.14, 0.1], ["workbench", 0.38, 0.1], ["locker", 0.62, 0.1], ["rack_i", 0.9, 0.12],
    ["car_lift", 0.5, 0.6], ["toolbox", 0.2, 0.6], ["crate", 0.08, 0.9], ["barrel", 0.92, 0.88]
  ],
  deco: [["int_poster", 0.75]],
  loot: [[0.06, 0.5], [0.94, 0.5]]
});

const ASAMBLEA = single({
  ...SCRAP, w: 1000, h: 700, name: "SALÓN DE ASAMBLEA", lore: "LOS SUPERVIVIENTES DECIDEN AQUÍ CON QUIÉN HABLAR",
  layout: [
    ["table", 0.5, 0.4], ["bench", 0.2, 0.7], ["bench", 0.5, 0.78], ["bench", 0.8, 0.7],
    ["shelf", 0.1, 0.12], ["radio", 0.85, 0.14]
  ],
  deco: [["int_poster", 0.4], ["int_poster", 0.6]],
  loot: [[0.06, 0.6], [0.94, 0.6]]
});

// ---------- Cañón: saqueadores ----------
const RAID_HQ = {
  start: "main",
  rooms: {
    main: {
      ...SCRAP, w: 1200, h: 780,
      name: "CUARTEL DE LOS SAQUEADORES", lore: "ESTE BANDO NO SIGUE A NADIE, SOLO COMPRA Y VENDE",
      layout: [
        ["bunk", 0.12, 0.3], ["bunk", 0.12, 0.6], ["table", 0.5, 0.5], ["chair", 0.4, 0.55],
        ["chair", 0.6, 0.55], ["crate", 0.82, 0.2], ["crate", 0.9, 0.2], ["barrel", 0.9, 0.8]
      ],
      deco: [["int_poster", 0.5]],
      loot: [[0.06, 0.92]],
      doors: [EXIT, up(0.5, "almacen", "ALMACÉN")]
    },
    almacen: {
      ...SCRAP, w: 1100, h: 700,
      name: "ALMACÉN DE BOTÍN", lore: "PIEZAS DE MISILES, DRONES Y MÁS",
      layout: [
        ["shelf", 0.12, 0.12], ["shelf", 0.32, 0.12], ["shelf", 0.52, 0.12], ["crate", 0.8, 0.2],
        ["crate", 0.88, 0.2], ["barrel", 0.2, 0.8], ["barrel", 0.8, 0.8]
      ],
      deco: [],
      loot: [[0.06, 0.5], [0.94, 0.5]],
      doors: [back("main")]
    }
  }
};

const MARKET = single({
  ...SCRAP, w: 1400, h: 800, name: "MERCADO EXÓTICO", lore: "AQUÍ TODO ESTÁ PERMITIDO",
  layout: [
    ["stall", 0.1, 0.14], ["stall", 0.3, 0.14], ["stall", 0.5, 0.14], ["stall", 0.7, 0.14],
    ["stall", 0.9, 0.14], ["stall", 0.2, 0.55], ["stall", 0.8, 0.55], ["crate", 0.5, 0.65],
    ["barrel", 0.06, 0.9], ["barrel", 0.94, 0.9]
  ],
  deco: [["int_poster", 0.3], ["int_poster", 0.7]],
  loot: [[0.06, 0.55], [0.94, 0.55], [0.5, 0.92]]
});

const CAVE_DEF = single({
  ...CAVE, w: 1000, h: 700, name: "CUEVA REFUGIO", lore: "ALGUIEN VIVIÓ AQUÍ HASTA HACE POCO",
  layout: [
    ["bunk", 0.15, 0.2], ["crate", 0.4, 0.15], ["barrel", 0.5, 0.15], ["table", 0.7, 0.6],
    ["chair", 0.6, 0.65], ["lamp", 0.9, 0.2]
  ],
  deco: [],
  loot: [[0.08, 0.85], [0.92, 0.5]]
});

const BUNKER_RAID = single({
  ...MIL, w: 900, h: 620, name: "PUESTO 9 - SATÉLITE", lore: "LOS SAQUEADORES USAN LA RADIO COMO PUESTO AVANZADO",
  layout: [
    ["bunk", 0.14, 0.14], ["radio", 0.72, 0.14], ["locker", 0.9, 0.12], ["table", 0.5, 0.58],
    ["chair", 0.38, 0.62], ["crate", 0.12, 0.88], ["crate", 0.2, 0.88], ["crate", 0.3, 0.88],
    ["barrel", 0.9, 0.84]
  ],
  deco: [["int_poster", 0.5]],
  loot: [[0.06, 0.5], [0.94, 0.4], [0.7, 0.9]]
});

// ---------- Ruinas: Lázaro-3 con seis alas (6 chips) ----------
const LAZARO = {
  start: "ingreso",
  rooms: {
    ingreso: {
      ...LAZ, w: 1200, h: 760,
      name: "LÁZARO-3 - INGRESO", lore: "BIENVENIDO. SU ESTANCIA FUE REGISTRADA",
      layout: [
        ["desk", 0.5, 0.45], ["terminal", 0.2, 0.12], ["terminal", 0.8, 0.12], ["plant", 0.08, 0.9],
        ["plant", 0.92, 0.9], ["bench", 0.2, 0.8]
      ],
      deco: [["int_poster", 0.5]],
      loot: [[0.94, 0.5]],
      doors: [EXIT, up(0.25, "investigacion", "INVESTIGACIÓN"), up(0.75, "dormitorios", "DORMITORIOS")]
    },
    investigacion: {
      ...LAZ, w: 1400, h: 800,
      name: "ALA DE INVESTIGACIÓN", lore: "NOTAS SOBRE EL SUJETO 07",
      layout: [
        ["desk", 0.2, 0.5], ["desk", 0.5, 0.5], ["desk", 0.8, 0.5], ["rack_i", 0.06, 0.2],
        ["terminal", 0.3, 0.12], ["terminal", 0.7, 0.12], ["cabinet", 0.92, 0.2]
      ],
      deco: [],
      loot: [[0.5, 0.88]],
      doors: [back("ingreso"), up(0.25, "capsulas", "CÁPSULAS"), up(0.75, "servidores", "SERVIDORES")]
    },
    capsulas: {
      ...LABF, w: 1400, h: 800,
      name: "SALA DE CÁPSULAS", lore: "LA CÁPSULA 07 ESTÁ ABIERTA POR DENTRO",
      layout: [
        ["capsule_i", 0.1, 0.14], ["capsule_i", 0.24, 0.14], ["capsule_i", 0.38, 0.14],
        ["capsule_i", 0.52, 0.14], ["capsule_i", 0.66, 0.14], ["capsule_i", 0.8, 0.14],
        ["capsule_i", 0.94, 0.14], ["desk", 0.3, 0.65], ["rack_i", 0.9, 0.6]
      ],
      deco: [],
      loot: [[0.08, 0.9]],
      items: [{ id: "card_lazaro", fx: 0.6, fy: 0.65, msg: "TARJETA DE LÁZARO-3 OBTENIDA" }],
      doors: [back("investigacion")]
    },
    dormitorios: {
      ...LAZ, w: 1200, h: 760,
      name: "DORMITORIOS INFANTILES", lore: "DIBUJOS PEGADOS EN LA PARED. TODOS TIENEN UN NÚMERO",
      layout: [
        ["bunk", 0.12, 0.25], ["bunk", 0.12, 0.55], ["bunk", 0.34, 0.25], ["bunk", 0.34, 0.55],
        ["rug", 0.7, 0.6], ["table", 0.75, 0.4], ["chair", 0.65, 0.45], ["plant", 0.94, 0.9]
      ],
      deco: [["int_window", 0.5]],
      loot: [[0.94, 0.5]],
      doors: [back("ingreso")]
    },
    servidores: {
      ...LABF, w: 1300, h: 760,
      name: "SERVIDORES Y CONTROL", lore: "LA IA DEL COMPLEJO SIGUE ESCUCHANDO",
      layout: [
        ["rack_i", 0.06, 0.2], ["rack_i", 0.16, 0.2], ["rack_i", 0.26, 0.2], ["rack_i", 0.74, 0.2],
        ["rack_i", 0.84, 0.2], ["rack_i", 0.94, 0.2], ["terminal", 0.5, 0.45], ["desk", 0.5, 0.75]
      ],
      deco: [],
      loot: [[0.06, 0.85]],
      doors: [
        back("investigacion"),
        up(0.5, "subterraneo", "NIVEL -1", {
          need: "card_lazaro", tint: 0x30e0ff, lock: "NIVEL RESTRINGIDO\nREQUIERE TARJETA DE LÁZARO-3"
        })
      ]
    },
    subterraneo: {
      ...LABF, w: 1400, h: 800,
      name: "NIVEL SUBTERRÁNEO", lore: "AQUÍ SE GUARDABAN LOS ARCHIVOS QUE NO DEBÍAN EXISTIR",
      layout: [
        ["rack_i", 0.06, 0.4], ["rack_i", 0.94, 0.4], ["capsule_i", 0.3, 0.14], ["capsule_i", 0.5, 0.14],
        ["capsule_i", 0.7, 0.14], ["terminal", 0.5, 0.6], ["generator", 0.15, 0.8]
      ],
      deco: [],
      loot: [[0.5, 0.88]],
      doors: [back("servidores")]
    }
  }
};

// ---------- Arkadia: antesala (2 chips) ----------
const ANTESALA = {
  start: "control",
  rooms: {
    control: {
      ...MIL, w: 1100, h: 740,
      name: "PUESTO DE CONTROL", lore: "NADIE PASA A ARKADIA SIN SER REGISTRADO",
      layout: [
        ["desk", 0.5, 0.45], ["terminal", 0.2, 0.12], ["terminal", 0.8, 0.12], ["locker", 0.94, 0.15],
        ["bench", 0.15, 0.85]
      ],
      deco: [["int_poster", 0.5]],
      loot: [[0.08, 0.6]],
      doors: [EXIT, up(0.5, "archivo", "ARCHIVO")]
    },
    archivo: {
      ...NEX, w: 1000, h: 700,
      name: "ARCHIVO DE ARKADIA", lore: "LA LISTA DE EVACUADOS NO INCLUYE A NINGÚN NIÑO",
      layout: [
        ["cabinet", 0.1, 0.12], ["cabinet", 0.2, 0.12], ["cabinet", 0.3, 0.12], ["cabinet", 0.7, 0.12],
        ["cabinet", 0.8, 0.12], ["cabinet", 0.9, 0.12], ["desk", 0.5, 0.6]
      ],
      deco: [],
      loot: [[0.08, 0.85]],
      doors: [back("control")]
    }
  }
};

// ---------- Taller de la ciudad: aquí se consigue la ganzúa (3 chips) ----------
const TALLER = {
  start: "main",
  rooms: {
    main: {
      ...ROOMS.workshop,
      name: "TALLER MECÁNICO",
      lore: "UNA GANZÚA OLVIDADA SOBRE EL BANCO",
      layout: LAYOUT.workshop,
      deco: WALLDECO.workshop,
      loot: LOOT.workshop,
      items: [{ id: "ganzua", fx: 0.3, fy: 0.36, msg: "GANZÚA OBTENIDA\nPUEDES ABRIR PUERTAS COMUNES" }],
      doors: [EXIT]
    }
  }
};

// Cada tipo de edificio tiene una o varias versiones; el id del edificio elige cuál.
// El mapa chico siempre usa la primera versión (la de siempre).
const DEFS = {
  house: [legacy("house"), HOUSE_B, HOUSE_C, HOUSE_D],
  shop: [legacy("shop")],
  workshop: [legacy("workshop")],
  taller: [TALLER],
  office: [legacy("office")],
  metro: [legacy("metro")],
  bunker: [legacy("bunker")],
  lab: [legacy("lab")],
  hospital: [HOSPITAL],
  nexara: [NEXARA],
  bank: [BANK],
  barracks: [BARRACKS],
  police: [POLICE],
  gas: [GAS],
  motel: [MOTEL],
  church: [CHURCH],
  milbase: [MILBASE],
  cantina: [CANTINA],
  dronesh: [DRONESH],
  asamblea: [ASAMBLEA],
  raid_hq: [RAID_HQ],
  market: [MARKET],
  cave: [CAVE_DEF],
  bunker_raid: [BUNKER_RAID],
  lazaro: [LAZARO],
  antesala: [ANTESALA]
};

export class InteriorScene extends Phaser.Scene {
  constructor() {
    super("InteriorScene");
  }

  init(data) {
    this.info = data;
  }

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
    const list = this.info.full ? DEFS[kind] : [DEFS[kind][0]];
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

    this.solids = this.physics.add.staticGroup();
    const floorH = H - WALL - 80;
    const at = (fx, fy) => ({ x: 40 + fx * (W - 80), y: WALL + 30 + fy * floorH });

    for (const [key, fx, fy] of room.layout) {
      const f = FURN[key];

      if (!f) continue;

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

    // Objetos clave (tarjetas, llaves, ganzúa, palancas) que se guardan como marcas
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
      on(this.cursors.left.isDown, this.wasd.left.isDown, touch.left);
    let dy = on(this.cursors.down.isDown, this.wasd.down.isDown, touch.down) -
      on(this.cursors.up.isDown, this.wasd.up.isDown, touch.up);

    const len = Math.hypot(dx, dy);
    const moving = len > 0;

    if (moving) {
      dx /= len;
      dy /= len;
      this.moveTime += delta;
    } else {
      this.moveTime = 0;
    }

    const running = moving && (this.shiftKey.isDown || this.moveTime > RUN_AFTER);
    const speed = running ? RUN_SPEED : SPEED;

    body.setVelocity(dx * speed, dy * speed);

    if (moving) {
      if (Math.abs(dx) >= Math.abs(dy)) this.facing = dx < 0 ? "left" : "right";
      else this.facing = dy < 0 ? "up" : "down";
    }

    this.player.anims.play(`hero_${this.facing}_${moving ? (running ? "run" : "walk") : "idle"}`, true);

    const fx = this.player.x;
    const fy = body.bottom;

    this.player.setDepth(fy);
    this.shadow.setPosition(fx, fy - 4).setDepth(fy - 1);

    for (const c of this.loot) {
      if (c.taken) continue;

      if (Math.abs(c.x - fx) < 50 && Math.abs(c.y - fy) < 50) {
        c.taken = true;
        c.sprite.destroy();
        this.from.takeLoot(c.id);
        this.updateHud();
      }
    }

    for (const it of this.items) {
      if (it.taken) continue;

      if (Math.abs(it.x - fx) < 50 && Math.abs(it.y - fy) < 50) {
        it.taken = true;
        it.sprite.destroy();
        this.flags.add(it.id);
        this.say(it.msg || "OBJETO OBTENIDO");
      }
    }

    if (performance.now() > this.exitLockUntil) {
      const { W, H } = this.size;

      for (const d of this.room.doors) {
        const x = 40 + d.fx * (W - 80);

        if (d.side === "bottom") {
          if (fy > H - 58 && Math.abs(fx - x) < 90) {
            this.useDoor(d);
            break;
          }
        } else if (fy < WALL + 56 && Math.abs(fx - x) < 70) {
          this.useDoor(d);
          break;
        }
      }
    }
  }
}
