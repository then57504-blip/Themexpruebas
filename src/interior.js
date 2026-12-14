// Interiores explorables: se abren al cruzar la puerta de un edificio.
import { TouchControls } from "./touch-controls.js";
import { neonText } from "./ui-theme.js";
import { createInteriorTextures, FURN } from "./interior-art.js";
import { PARTY_NAME } from "./city-art.js";

const WALL = 190; // alto de la pared del fondo
const SPEED = 190;
const RUN_SPEED = 270;
const RUN_AFTER = 900;
const HERO_FEET = { w: 22, h: 14, offX: 21, offY: 96 };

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
  hospital: {
    w: 1400, h: 860, floor: "int_floor", ft: 0xdfe9ee, wt: 0xcfe0e6,
    name: "HOSPITAL CENTRAL", lore: "LOS REGISTROS TERMINAN EL DÍA DE CENIZA"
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

// [objeto, x, y] como fracción del suelo (0 a 1). Todo va alineado y ordenado.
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
  hospital: [
    ["med_cabinet", 0.06, 0.08], ["xray", 0.84, 0.1], ["med_cabinet", 0.94, 0.08],
    ["hosp_bed", 0.14, 0.28], ["iv", 0.22, 0.28], ["hosp_bed", 0.3, 0.28], ["iv", 0.38, 0.28],
    ["hosp_bed", 0.46, 0.28], ["iv", 0.54, 0.28], ["hosp_bed", 0.62, 0.28],
    ["hosp_bed", 0.14, 0.58], ["iv", 0.22, 0.58], ["hosp_bed", 0.3, 0.58], ["iv", 0.38, 0.58],
    ["hosp_bed", 0.46, 0.58], ["iv", 0.54, 0.58], ["hosp_bed", 0.62, 0.58],
    ["desk", 0.86, 0.8], ["bench", 0.14, 0.92], ["plant", 0.95, 0.94]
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

// Decoración de la pared del fondo: [objeto, x como fracción del ancho]
const WALLDECO = {
  house: [["int_window", 0.18], ["int_poster", 0.5], ["int_window", 0.82]],
  shop: [],
  workshop: [["int_poster", 0.5]],
  hospital: [["int_window", 0.25], ["int_cross", 0.5], ["int_window", 0.75]],
  office: [["int_window", 0.25], ["int_poster", 0.5], ["int_window", 0.75]],
  metro: [["int_poster", 0.22], ["int_poster", 0.78]],
  bunker: [["int_poster", 0.5]],
  lab: []
};

// Dónde hay chips escondidos (3 por edificio)
const LOOT = {
  house: [[0.08, 0.5], [0.92, 0.5], [0.6, 0.94]],
  shop: [[0.06, 0.62], [0.94, 0.62], [0.3, 0.92]],
  workshop: [[0.06, 0.45], [0.94, 0.45], [0.7, 0.92]],
  hospital: [[0.78, 0.3], [0.86, 0.52], [0.3, 0.94]],
  office: [[0.08, 0.5], [0.92, 0.5], [0.3, 0.9]],
  metro: [[0.08, 0.4], [0.92, 0.4], [0.5, 0.92]],
  bunker: [[0.06, 0.5], [0.94, 0.4], [0.7, 0.9]],
  lab: [[0.06, 0.3], [0.94, 0.3], [0.5, 0.92]]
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
    const kind = ROOMS[this.info.kind] ? this.info.kind : "house";
    const room = ROOMS[kind];
    const W = room.w;
    const H = room.h;

    this.from = this.scene.get(this.info.from);
    this.room = room;
    this.size = { W, H };
    this.leaving = false;
    this.facing = "up";
    this.moveTime = 0;

    createInteriorTextures(this);

    this.cameras.main.setBackgroundColor("#000000");
    this.cameras.main.setBounds(0, 0, W, H);
    this.physics.world.setBounds(40, WALL + 6, W - 80, H - WALL - 36);

    // Suelo, paredes y puerta de salida
    this.add.tileSprite(W / 2, (WALL + H) / 2, W, H - WALL, room.floor)
      .setTint(room.ft).setDepth(-100);
    this.add.tileSprite(W / 2, WALL / 2, W, WALL, "int_wall")
      .setTint(room.wt).setDepth(-99);
    this.add.rectangle(20, H / 2, 40, H, 0x15161a).setDepth(-98);
    this.add.rectangle(W - 20, H / 2, 40, H, 0x15161a).setDepth(-98);
    this.add.rectangle(W / 2, H - 12, W, 24, 0x15161a).setDepth(-98);
    this.add.image(W / 2, H, "int_door").setOrigin(0.5, 1).setDepth(-97);

    for (const [key, fx] of WALLDECO[kind]) {
      this.add.image(40 + fx * (W - 80), WALL / 2 + 10, key).setDepth(-90);
    }

    // Muebles alineados
    this.solids = this.physics.add.staticGroup();
    const floorH = H - WALL - 80;
    const at = (fx, fy) => ({ x: 40 + fx * (W - 80), y: WALL + 30 + fy * floorH });

    for (const [key, fx, fy] of LAYOUT[kind]) {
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

    // Chips escondidos
    this.loot = [];

    LOOT[kind].slice(0, this.info.loot || 3).forEach(([fx, fy], k) => {
      const id = `i${this.info.id}_${k}`;

      if (this.from.collected.has(id)) return;

      const p = at(fx, fy);
      const sprite = this.add.image(p.x, p.y - 20, "coin").setScale(3).setDepth(p.y);

      this.tweens.add({ targets: sprite, y: p.y - 30, duration: 700, yoyo: true, repeat: -1 });
      this.loot.push({ id, x: p.x, y: p.y, sprite });
    });

    // Personaje (aparece unos pasos arriba de la puerta de salida)
    this.shadow = this.add.image(W / 2, H - 150, "shadow").setAlpha(0.4);
    this.player = this.physics.add.sprite(W / 2, H - 150 - 54, "hero_sheet", "up_idle_0");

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

  leave() {
    if (this.leaving) return;

    this.leaving = true;
    if (this.touch) this.touch.reset();
    this.scene.resume(this.info.from);
    this.scene.stop();
  }

  update(time, delta) {
    if (this.leaving || !this.player) return;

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

    // Chips
    for (const c of this.loot) {
      if (c.taken) continue;

      if (Math.abs(c.x - fx) < 50 && Math.abs(c.y - fy) < 50) {
        c.taken = true;
        c.sprite.destroy();
        this.from.takeLoot(c.id);
        this.updateHud();
      }
    }

    // Salida por la puerta de abajo
    const { W, H } = this.size;

    if (performance.now() > this.exitLockUntil && fy > H - 58 && Math.abs(fx - W / 2) < 90) {
      this.leave();
    }
  }
     }
