import { TouchControls } from "./touch-controls.js";
import { SaveGame } from "./settings.js";
import { RED, GREEN_CSS, FONT, neonText } from "./ui-theme.js";
import { createHeroTextures, createHeroAnimations } from "./hero-sprites.js";
import { generateWorld, zoneAt, zoneRect, ZONE_NAMES } from "./world-gen.js";
import { createWorldTextures } from "./world-art.js";
import { createStoryTextures } from "./story-art.js";
import { createCityTextures } from "./city-art.js";
import { InteriorScene } from "./interior.js";
import { LockpickScene } from "./lockpick.js";

const SPEED = 200;
const RUN_SPEED = 290;
const RUN_AFTER = 900;
const HERO_FEET = { w: 22, h: 14, offX: 21, offY: 96 };

const GROUND_KEYS = [
  "ground_city",
  "ground_glass",
  "ground_rock",
  "ground_ruin",
  "ground_metal"
];

const CHUNK = 900;

const GRADE = [0xe8d4c0, 0xf0e6b8, 0xffb48a, 0xd0d8e4, 0xc8f0ff];
const ZONE_FILL = [0x6b6560, 0xcfae6a, 0xa65f3b, 0x6f7885, 0x2c6f86];

export class DesertScene extends Phaser.Scene {
  constructor(key = "DesertScene", cfg = { w: 7200, h: 5400, seed: 11 }) {
    super(key);
    this.cfg = cfg;
  }

  init(data) {
    this.loadRequested = !!(data && data.load);
  }

  create() {
    this.hood = false;
    this.mask = false;
    this.finished = false;
    this.coinCount = 0;
    this.collected = new Set();
    this.flags = new Set();
    this.currentZone = -1;
    this.activeCheckpoint = -1;
    this.hurtUntil = 0;
    this.facing = "down";
    this.busyUntil = 0;
    this.moveTime = 0;
    this.doorLockUntil = 0;
    this.pendingDoor = null;
    this.gradeColor = GRADE[0];

    this.world = generateWorld(this.cfg);
    const { w, h } = this.world;

    this.physics.world.setBounds(0, 0, w, h);
    this.cameras.main.setBounds(0, 0, w, h);
    this.cameras.main.setBackgroundColor("#3a2a1e");

    createWorldTextures(this);
    createStoryTextures(this);
    createCityTextures(this);
    createHeroTextures(this);
    createHeroAnimations(this);

    if (!this.scene.get("InteriorScene")) {
      this.scene.add("InteriorScene", InteriorScene);
    }

    if (!this.scene.get("LockpickScene")) {
      this.scene.add("LockpickScene", LockpickScene);
    }

    this.buildInput();
    this.registerPauseHooks();
    this.buildGround();
    this.buildRoad();
    this.buildDecor();
    this.buildGates();
    this.buildPools();
    this.buildCoins();
    this.buildCheckpoints();
    this.buildStreaming();
    this.buildPlayer();
    this.checkHeroTexture();
    this.buildAtmosphere();
    this.buildHud();

    if (this.loadRequested) {
      this.applySave();
    }

    this.showBanner(
      "AÑO 2071. DESPIERTAS EN LA METRÓPOLIS CAÍDA\nLA RADIO REPITE: «AURORA SIGUE EN PIE»\nENTRA A LOS EDIFICIOS POR SUS PUERTAS\nFLECHAS O WASD PARA MOVERTE",
      13,
      80,
      6000
    );
  }

  buildInput() {
    this.touchControls = new TouchControls(this);
    this.cursors = this.input.keyboard.createCursorKeys();

    const keys = Phaser.Input.Keyboard.KeyCodes;
    this.wasd = this.input.keyboard.addKeys({
      up: keys.W,
      down: keys.S,
      left: keys.A,
      right: keys.D
    });
    this.escape = this.input.keyboard.addKey(keys.ESC);
    this.hoodKey = this.input.keyboard.addKey(keys.H);
    this.maskKey = this.input.keyboard.addKey(keys.M);
    this.shiftKey = this.input.keyboard.addKey(keys.SHIFT);
  }

  registerPauseHooks() {
    this.ignoreEscUntil = 0;

    if (this.onResume) {
      this.events.off("resume", this.onResume);
    }

    if (this.onLock) {
      this.events.off("lockpick-result", this.onLock);
    }

    // El minijuego avisa con este evento justo antes de reanudar la escena
    this.onLock = result => {
      if (result && result.ok) this.flags.add("open_" + result.id);
    };

    this.onResume = () => {
      this.ignoreEscUntil = performance.now() + 300;
      this.touchControls.rebuild();

      if (this.pendingDoor !== null) {
        if (this.flags.has("open_" + this.pendingDoor)) {
          this.showBanner("PUERTA ABIERTA", 20, 150, 1800);
        }

        this.pendingDoor = null;
      }
    };

    this.events.on("lockpick-result", this.onLock);
    this.events.on("resume", this.onResume);
  }

  openPause() {
    if (this.scene.isPaused()) return;

    this.touchControls.reset();
    this.scene.launch("PauseScene", { from: this.scene.key });
    this.scene.pause();
  }

  // Aparta al personaje de la puerta para que no vuelva a disparar la entrada
  stepAwayFromDoor(b) {
    this.doorLockUntil = performance.now() + 1500;
    this.facing = "down";
    this.moveTime = 0;
    this.player.body.setVelocity(0, 0);
    this.player.setPosition(b.x, b.y + 70 - 54);
    this.playHero("idle");
    this.touchControls.reset();
  }

  enterBuilding(b) {
    this.stepAwayFromDoor(b);

    // Puerta común con cerradura: hace falta la ganzúa y el minijuego
    if (b.lock && b.lock.type === "pick" && !this.flags.has("open_" + b.id)) {
      if (!this.flags.has("ganzua")) {
        this.showBanner("PUERTA CERRADA\nNECESITAS UNA GANZÚA\nBUSCA EN EL TALLER", 16, 150, 2600);
        return;
      }

      this.pendingDoor = b.id;

      this.scene.launch("LockpickScene", {
        from: this.scene.key,
        id: b.id,
        level: b.lock.level,
        seed: b.id * 7919 + 13
      });
      this.scene.pause();
      return;
    }

    this.scene.launch("InteriorScene", {
      from: this.scene.key,
      kind: b.kind,
      id: b.id,
      loot: b.loot,
      full: !!this.cfg.full
    });
    this.scene.pause();
  }

  buildGround() {
    const { w, h } = this.world;

    for (let z = 0; z < 5; z++) {
      const [rx, ry, rw, rh] = zoneRect(z, w, h);

      this.add.tileSprite(rx + rw / 2, ry + rh / 2, rw, rh, GROUND_KEYS[z])
        .setDepth(-10000);
    }
  }

  buildRoad() {
    const { path, avenues, roadFrom, blocks, xs, ys } = this.world;

    const curb = this.add.graphics().setDepth(-9850);
    curb.fillStyle(0x8c867c, 1);

    for (const a of avenues) {
      curb.fillRect(a.x - a.w / 2 - 40, a.y - a.h / 2 - 40, a.w + 80, a.h + 80);
    }

    const yard = this.add.graphics().setDepth(-9840);
    yard.fillStyle(0x1e2024, 0.55);

    for (const b of blocks) {
      yard.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
    }

    for (const a of avenues) {
      this.add.tileSprite(a.x, a.y, a.w, a.h, "asphalt").setDepth(-9800);
    }

    const lines = this.add.graphics().setDepth(-9700);
    lines.lineStyle(4, 0xcaa84a, 0.5);

    for (const a of avenues) {
      if (a.w > a.h) {
        for (let x = a.x - a.w / 2 + 40; x < a.x + a.w / 2 - 40; x += 90) {
          lines.lineBetween(x, a.y, x + 44, a.y);
        }
      } else {
        for (let y = a.y - a.h / 2 + 40; y < a.y + a.h / 2 - 40; y += 90) {
          lines.lineBetween(a.x, y, a.x, y + 44);
        }
      }
    }

    lines.fillStyle(0xe8e0d0, 0.55);
    const half = avenues[0].h / 2;

    for (const ix of xs) {
      for (const iy of ys) {
        for (const s of [-1, 1]) {
          for (let k = -half + 20; k < half - 10; k += 34) {
            lines.fillRect(ix + s * (half + 70) - 35, iy + k, 70, 16);
            lines.fillRect(ix + k, iy + s * (half + 70) - 35, 16, 70);
          }
        }
      }
    }

    const g = this.add.graphics().setDepth(-9000);
    const pts = path.slice(roadFrom);

    const stroke = (width, color, alpha) => {
      g.lineStyle(width, color, alpha);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);

      for (let i = 1; i < pts.length; i++) {
        g.lineTo(pts[i].x, pts[i].y);
      }

      g.strokePath();
      g.fillStyle(color, alpha);

      for (const p of pts) {
        g.fillCircle(p.x, p.y, width / 2);
      }
    };

    stroke(230, 0x7a4a2a, 0.22);
    stroke(190, 0xa0693b, 0.3);
    stroke(120, 0xb98350, 0.22);
  }

  buildDecor() {
    this.obstacles = this.physics.add.staticGroup();

    for (const o of this.world.obstacles) {
      const block = this.obstacles.create(o.x, o.y, "px", null, false);
      block.setVisible(false);
      block.setDisplaySize(o.w, o.h);
      block.refreshBody();
    }
  }

  // Compuertas que se abren con una marca (por ejemplo, la del cuartel del desierto)
  buildGates() {
    this.gates = [];

    for (const g of this.world.gates || []) {
      const block = this.obstacles.create(g.x, g.y - g.h / 2, "px", null, false);
      block.setVisible(false);
      block.setDisplaySize(g.w, g.h);
      block.refreshBody();

      const gfx = this.add.graphics().setDepth(g.y);
      gfx.fillStyle(0x23272e, 1);
      gfx.fillRect(g.x - g.w / 2, g.y - g.h - 60, g.w, g.h + 60);
      gfx.fillStyle(0x4a4f57, 1);
      gfx.fillRect(g.x - g.w / 2, g.y - g.h - 60, g.w, 8);

      for (let x = g.x - g.w / 2 + 10; x < g.x + g.w / 2 - 30; x += 50) {
        gfx.fillStyle(0xc8a83a, 1);
        gfx.fillRect(x, g.y - g.h - 40, 24, 16);
        gfx.fillStyle(0x15151a, 1);
        gfx.fillRect(x + 24, g.y - g.h - 40, 24, 16);
      }

      gfx.fillStyle(0xd63b3b, 1);
      gfx.fillCircle(g.x, g.y - g.h - 76, 8);

      const label = neonText(this, g.x, g.y - g.h - 106, "COMPUERTA SELLADA", 12)
        .setDepth(g.y + 1);

      this.gates.push({ ...g, block, gfx, label, open: false });
    }
  }

  updateGates() {
    for (const g of this.gates) {
      if (g.open || !this.flags.has(g.flag)) continue;

      g.open = true;
      this.obstacles.remove(g.block, true, true);
      g.gfx.destroy();
      g.label.destroy();
      this.showBanner("LA COMPUERTA DEL CAÑÓN SE ABRIÓ", 18, 150, 2200);
    }
  }

  buildStreaming() {
    this.chunks = new Map();
    this.chunkSig = "";

    const add = (list, item) => {
      const cx = Math.floor(item.x / CHUNK);
      const cy = Math.floor(item.y / CHUNK);
      const key = `${cx},${cy}`;
      let chunk = this.chunks.get(key);

      if (!chunk) {
        chunk = { cx, cy, decor: [], coins: [], objs: [], active: false };
        this.chunks.set(key, chunk);
      }

      chunk[list].push(item);
    };

    for (const d of this.world.decor) add("decor", d);
    for (const c of this.coins) add("coins", c);
  }

  activateChunk(chunk) {
    chunk.active = true;

    for (const d of chunk.decor) {
      const img = this.add.image(d.x, d.y, d.key).setOrigin(0.5, 1);
      img.setFlipX(d.flip);
      img.setScale(d.scale || 1);

      let depth = d.y;

      if (d.key === "dune") depth = -8000;
      if (d.key === "scorch") depth = -7600;

      img.setDepth(depth);
      chunk.objs.push(img);
    }

    for (const c of chunk.coins) {
      if (c.taken) continue;

      c.sprite = this.add.image(c.x, c.y, "coin").setScale(3).setDepth(c.y);
      chunk.objs.push(c.sprite);
    }
  }

  deactivateChunk(chunk) {
    chunk.active = false;

    for (const o of chunk.objs) o.destroy();

    chunk.objs = [];

    for (const c of chunk.coins) c.sprite = null;
  }

  updateChunks() {
    const v = this.cameras.main.worldView;
    const x0 = Math.floor((v.x - 500) / CHUNK);
    const x1 = Math.floor((v.right + 500) / CHUNK);
    const y0 = Math.floor((v.y - 350) / CHUNK);
    const y1 = Math.floor((v.bottom + 1100) / CHUNK);
    const sig = `${x0},${x1},${y0},${y1}`;

    if (sig === this.chunkSig) return;

    this.chunkSig = sig;

    for (const chunk of this.chunks.values()) {
      const inside = chunk.cx >= x0 && chunk.cx <= x1 &&
        chunk.cy >= y0 && chunk.cy <= y1;

      if (inside && !chunk.active) this.activateChunk(chunk);
      else if (!inside && chunk.active) this.deactivateChunk(chunk);
    }
  }

  // ===== FIN DE LA MITAD 1: pega la mitad 2 justo debajo =====
  buildPools() {
    this.pools = this.world.pools;

    for (const p of this.pools) {
      const glow = this.add.image(p.x, p.y, "glow");
      glow.setDisplaySize(p.rx * 3, p.ry * 3);
      glow.setDepth(-7000).setBlendMode(Phaser.BlendModes.ADD);

      const pool = this.add.image(p.x, p.y, "toxic");
      pool.setDisplaySize(p.rx * 2, p.ry * 2).setDepth(-6900);

      this.tweens.add({
        targets: [glow, pool],
        alpha: { from: 0.78, to: 1 },
        duration: 900 + Math.random() * 600,
        yoyo: true,
        repeat: -1
      });
    }
  }

  buildCoins() {
    this.coins = this.world.coins.map((c, id) => ({
      id,
      x: c.x,
      y: c.y,
      taken: false,
      sprite: null
    }));

    this.totalChips = this.coins.length + this.world.lootTotal;
  }

  buildCheckpoints() {
    this.checkpoints = this.world.checkpoints.map(cp => {
      this.add.rectangle(cp.x, cp.y - 28, 4, 56, 0x4a3a30).setDepth(cp.y);
      const flag = this.add.rectangle(cp.x + 14, cp.y - 50, 24, 14, 0xa92e32)
        .setDepth(cp.y + 1);

      return { x: cp.x, y: cp.y, flag, active: false };
    });
  }

  buildPlayer() {
    const { start } = this.world;

    this.shadow = this.add.image(start.x, start.y, "shadow").setAlpha(0.4);

    this.player = this.physics.add.sprite(
      start.x,
      start.y - 54,
      "hero_sheet",
      "down_idle_0"
    );

    const body = this.player.body;
    body.setCollideWorldBounds(true);
    body.setSize(HERO_FEET.w, HERO_FEET.h, false);
    body.setOffset(HERO_FEET.offX, HERO_FEET.offY);

    this.physics.add.collider(this.player, this.obstacles);

    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    this.respawn = { x: start.x, y: start.y };
  }

  checkHeroTexture() {
    const tex = this.textures.exists("hero_sheet") && this.textures.get("hero_sheet");

    if (tex && tex.has("down_idle_0")) return;

    neonText(this, 400, 400, "ERROR: usa el hero-sprites.js de texto (sin hero-sheet)", 13)
      .setScrollFactor(0)
      .setDepth(30000);
  }

  playHero(name) {
    this.player.anims.play(`hero_${this.facing}_${name}`, true);
  }

  startAction(name, ms) {
    this.busyUntil = this.time.now + ms;
    this.moveTime = 0;
    this.player.body.setVelocity(0, 0);
    this.player.anims.play(`hero_${this.facing}_${name}`, false);
  }

  respawnPlayer() {
    this.hurtUntil = this.time.now + 1200;
    this.startAction("hurt", 420);
    this.player.setTint(0xff7777);

    this.time.delayedCall(420, () => {
      this.player.clearTint();
      this.player.setPosition(this.respawn.x, this.respawn.y - 54);
      this.player.body.setVelocity(0, 0);
      this.cameras.main.flash(260, 120, 20, 0);
      this.hurtUntil = this.time.now + 600;
    });
  }

  buildAtmosphere() {
    this.grade = this.add.rectangle(400, 225, 800, 450, GRADE[0])
      .setScrollFactor(0)
      .setDepth(9000)
      .setBlendMode(Phaser.BlendModes.MULTIPLY);

    this.add.image(400, 225, "vignette").setScrollFactor(0).setDepth(9100);

    const area = new Phaser.Geom.Rectangle(0, 0, 800, 450);

    const dust = this.add.particles(0, 0, "dust", {
      emitZone: { type: "random", source: area },
      lifespan: { min: 4500, max: 8500 },
      speedX: { min: 18, max: 60 },
      speedY: { min: -12, max: 10 },
      scale: { start: 0.5, end: 1.3 },
      alpha: { onEmit: () => 0, onUpdate: (p, k, t) => Math.sin(Math.PI * t) * 0.55 },
      tint: 0xf4d8a6,
      frequency: 70,
      quantity: 1
    });
    dust.setScrollFactor(0).setDepth(8500);

    const haze = this.add.particles(0, 0, "dust", {
      emitZone: { type: "random", source: area },
      lifespan: { min: 7000, max: 11000 },
      speedX: { min: 30, max: 70 },
      speedY: { min: -4, max: 4 },
      scale: { start: 7, end: 11 },
      alpha: { onEmit: () => 0, onUpdate: (p, k, t) => Math.sin(Math.PI * t) * 0.07 },
      tint: 0xe8b678,
      frequency: 700,
      quantity: 1
    });
    haze.setScrollFactor(0).setDepth(8400);
  }

  setGrade(color) {
    const from = Phaser.Display.Color.ValueToColor(this.gradeColor);
    const to = Phaser.Display.Color.ValueToColor(color);
    this.gradeColor = color;

    this.tweens.addCounter({
      from: 0,
      to: 100,
      duration: 1600,
      onUpdate: tween => {
        const c = Phaser.Display.Color.Interpolate.ColorWithColor(
          from,
          to,
          100,
          tween.getValue()
        );
        this.grade.setFillStyle(Phaser.Display.Color.GetColor(c.r, c.g, c.b));
      }
    });
  }

  buildHud() {
    this.hud = neonText(this, 20, 20, "", 18, { originX: 0, originY: 0 })
      .setPadding(8)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(20000);

    this.updateHud();

    const { w, h, path } = this.world;
    const mw = 150;
    const mh = Math.round((mw * h) / w);
    const mx = 640;
    const my = 436 - mh;
    const k = mw / w;

    const g = this.add.graphics().setScrollFactor(0).setDepth(20000);
    g.fillStyle(0x0b0b14, 0.8);
    g.fillRect(mx - 4, my - 4, mw + 8, mh + 8);

    for (let z = 0; z < 5; z++) {
      const [rx, ry, rw, rh] = zoneRect(z, w, h);
      g.fillStyle(ZONE_FILL[z], 0.85);
      g.fillRect(mx + rx * k, my + ry * k, rw * k, rh * k);
    }

    g.lineStyle(2, 0xffffff, 0.55);
    g.beginPath();
    g.moveTo(mx + path[0].x * k, my + path[0].y * k);

    for (let i = 1; i < path.length; i++) {
      g.lineTo(mx + path[i].x * k, my + path[i].y * k);
    }

    g.strokePath();

    g.lineStyle(2, RED, 1);
    g.strokeRect(mx - 4, my - 4, mw + 8, mh + 8);

    this.mini = { mx, my, k };
    this.dot = this.add.circle(mx, my, 3, 0x39ff14)
      .setScrollFactor(0)
      .setDepth(20001);
  }

  updateHud() {
    this.hud.setText(`CHIPS ${this.coinCount}/${this.totalChips}`);
  }

  showBanner(text, size = 30, y = 110, delay = 1800) {
    const banner = neonText(this, 400, y, text, size)
      .setPadding(12)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(20100);

    this.tweens.add({
      targets: banner,
      alpha: 0,
      delay,
      duration: 600,
      onComplete: () => banner.destroy()
    });
  }

  getSaveData() {
    return {
      map: this.scene.key,
      checkpoint: this.activeCheckpoint,
      coins: Array.from(this.collected),
      flags: Array.from(this.flags),
      hood: this.hood,
      mask: this.mask
    };
  }

  applySave() {
    const save = SaveGame.read();

    if (!save || save.map !== this.scene.key) return;

    const ids = new Set(save.coins || []);

    for (const c of this.coins) {
      if (ids.has(c.id)) this.takeCoin(c, false);
    }

    for (const id of ids) {
      if (typeof id === "string") this.collected.add(id);
    }

    this.coinCount = this.collected.size;

    // Tarjetas, llaves y palancas que ya tenías
    this.flags = new Set(save.flags || []);

    if (typeof save.checkpoint === "number" && save.checkpoint >= 0) {
      for (let i = 0; i <= save.checkpoint; i++) this.activate(i, false);

      const cp = this.checkpoints[save.checkpoint];

      if (cp) {
        this.respawn = { x: cp.x, y: cp.y };
        this.player.setPosition(cp.x, cp.y - 54);
      }
    }

    this.hood = !!save.hood;
    this.mask = !!save.mask;
    this.updateHud();
  }

  takeCoin(c, count = true) {
    if (c.taken) return;

    c.taken = true;

    if (c.sprite) {
      c.sprite.destroy();
      c.sprite = null;
    }

    this.collected.add(c.id);
    this.coinCount = this.collected.size;

    if (count) this.updateHud();
  }

  takeLoot(id) {
    if (this.collected.has(id)) return;

    this.collected.add(id);
    this.coinCount = this.collected.size;
    this.updateHud();
  }

  activate(index, save = true) {
    const cp = this.checkpoints[index];

    if (!cp || cp.active) return;

    cp.active = true;
    cp.flag.setFillStyle(0x3fbf5f);

    if (save) {
      this.activeCheckpoint = index;
      this.respawn = { x: cp.x, y: cp.y };
      SaveGame.write(this.getSaveData());
      this.showBanner("PUNTO DE CONTROL", 22, 150, 1200);
      this.startAction("pickup", 520);
    } else {
      this.activeCheckpoint = Math.max(this.activeCheckpoint, index);
    }
  }

  finishLevel() {
    this.finished = true;
    this.player.body.setVelocity(0, 0);
    this.facing = "down";
    this.player.anims.play("hero_down_win", true);

    SaveGame.clear();

    neonText(
      this,
      400,
      200,
      `¡LLEGASTE A LAS PUERTAS DE ARKADIA!\nCHIPS: ${this.coinCount}/${this.totalChips}`,
      28
    )
      .setPadding(14)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(20200);

    this.time.delayedCall(3500, () => {
      this.scene.start("MenuScene");
    });
  }

  handleMenuInput() {
    if (Phaser.Input.Keyboard.JustDown(this.escape) &&
        performance.now() > this.ignoreEscUntil) {
      this.openPause();
    }

    const hoodTap = this.touchControls.consumeHood();
    const maskTap = this.touchControls.consumeMask();

    if (Phaser.Input.Keyboard.JustDown(this.hoodKey) || hoodTap) {
      this.hood = !this.hood;
    }

    if (Phaser.Input.Keyboard.JustDown(this.maskKey) || maskTap) {
      this.mask = !this.mask;
    }

    this.touchControls.setToggles(this.hood, this.mask);
  }

  movePlayer(time, delta) {
    const body = this.player.body;

    if (this.time.now < this.busyUntil) {
      body.setVelocity(0, 0);
      return;
    }

    const touch = this.touchControls.pressed;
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

    const running = moving &&
      (this.shiftKey.isDown || this.moveTime > RUN_AFTER);
    const speed = running ? RUN_SPEED : SPEED;

    body.setVelocity(dx * speed, dy * speed);

    if (moving) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        this.facing = dx < 0 ? "left" : "right";
      } else {
        this.facing = dy < 0 ? "up" : "down";
      }
    }

    this.playHero(moving ? (running ? "run" : "walk") : "idle");
  }

  update(time, delta) {
    if (this.finished) return;

    this.handleMenuInput();
    this.movePlayer(time, delta);
    this.updateChunks();
    this.updateGates();

    const body = this.player.body;
    const fx = this.player.x;
    const fy = body.bottom;

    this.player.setDepth(fy);
    this.shadow.setPosition(fx, fy - 4).setDepth(fy - 1);

    const { w, h, goal } = this.world;

    const zone = zoneAt(fx, fy, w, h);

    if (zone !== this.currentZone) {
      this.currentZone = zone;
      this.showBanner(ZONE_NAMES[zone]);
      this.setGrade(GRADE[zone]);
    }

    if (performance.now() > this.doorLockUntil) {
      for (const b of this.world.buildings) {
        if (Math.abs(fx - b.x) < 55 &&
            fy < b.y - 10 &&
            fy > b.y - 80) {
          this.enterBuilding(b);
          return;
        }
      }
    }

    for (const c of this.coins) {
      if (c.taken) continue;

      const dx = c.x - fx;
      const dy = c.y - (fy - 24);

      if (dx * dx + dy * dy < 2800) this.takeCoin(c);
    }

    this.checkpoints.forEach((cp, i) => {
      if (!cp.active && Math.hypot(cp.x - fx, cp.y - fy) < 90) {
        this.activate(i);
      }
    });

    if (this.time.now > this.hurtUntil) {
      for (const p of this.pools) {
        const nx = (fx - p.x) / (p.rx * 0.85);
        const ny = (fy - p.y) / (p.ry * 0.85);

        if (nx * nx + ny * ny < 1) {
          this.respawnPlayer();
          break;
        }
      }
    }

    if (Math.hypot(goal.x - fx, goal.y - 90 - fy) < 110) {
      this.finishLevel();
    }

    const m = this.mini;
    this.dot.setPosition(m.mx + fx * m.k, m.my + fy * m.k);
  }
      }
