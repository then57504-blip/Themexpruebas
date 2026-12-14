import { DesertScene } from "./desert.js";
import { TouchControls } from "./touch-controls.js";
import { SaveGame } from "./settings.js";
import { neonText } from "./ui-theme.js";
import {
  createHeroTextures,
  createHeroAnimations
} from "./hero-sprites.js";

const WORLD_W = 18500;
const WORLD_H = 1200;
const G = 1130; // y de la superficie del suelo
const GOAL_X = 18300;

const AREAS = [
  { name: "ENTRADA", from: 0, to: 3000 },
  { name: "DUNAS ABIERTAS", from: 3000, to: 7500 },
  { name: "CAÑÓN", from: 7500, to: 11500 },
  { name: "RUINAS", from: 11500, to: 16000 },
  { name: "ZONA FINAL", from: 16000, to: 18500 }
];

// [x inicial, ancho] de cada pozo en el suelo
const PITS = [
  [1900, 140], [2500, 160],
  [3600, 150], [4300, 170], [5000, 160], [5800, 170], [6500, 160], [7100, 150],
  [7900, 170], [8700, 170], [9500, 170], [10300, 170], [11100, 170],
  [11900, 160], [12700, 170], [13500, 170], [14300, 170], [15100, 170], [15700, 160],
  [16300, 170], [16700, 170], [17100, 170], [17500, 170], [17900, 170]
];

const CHECKPOINTS = [1500, 3000, 5400, 7300, 9100, 11400, 13200, 15500, 16050, 17350];

function rng(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class DesertGrandScene extends DesertScene {
  constructor() {
    super("DesertGrandScene");
  }

  create() {
    this.hood = false;
    this.mask = false;
    this.wasOnGround = false;
    this.landUntil = 0;
    this.prevVy = 0;

    this.coinCount = 0;
    this.totalCoins = 0;
    this.collected = new Set();
    this.finished = false;
    this.currentArea = -1;
    this.platforms = [];
    this.groundBodies = [];
    this.checkpoints = [];
    this.lastCheckpointX = null;
    this.respawn = { x: 100, y: G - 80 };

    this.physics.world.setBounds(0, 0, WORLD_W, WORLD_H);
    this.physics.world.setBoundsCollision(true, true, true, false);
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.cameras.main.setBackgroundColor("#d69d57");

    this.createCoinTexture();
    this.coinGroup = this.physics.add.staticGroup();

    this.buildBackground();
    this.buildInput();
    this.registerPauseHooks();
    this.buildGround();
    this.buildAreaDecor();
    this.buildPlatforms();
    this.buildCheckpoints();
    this.buildGoal();
    this.buildPlayer();
    this.buildHud();

    if (this.loadRequested) {
      this.applySave();
    }
  }

  createCoinTexture() {
    if (this.textures.exists("coin")) return;

    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xb8860b);
    g.fillRect(2, 0, 4, 8);
    g.fillRect(0, 2, 8, 4);
    g.fillStyle(0xffd54a);
    g.fillRect(2, 1, 4, 6);
    g.fillRect(1, 2, 6, 4);
    g.fillStyle(0xfff3a0);
    g.fillRect(2, 2, 2, 2);
    g.generateTexture("coin", 8, 8);
    g.destroy();
  }

  buildBackground() {
    const sky = this.add.graphics().setScrollFactor(0).setDepth(-100);
    sky.fillGradientStyle(0xf4b168, 0xf4b168, 0x746976, 0x746976, 1);
    sky.fillRect(0, 0, 800, 450);

    const sunX = 800 * 0.78;
    this.add.circle(sunX, 90, 55, 0xffd69a, 0.18).setScrollFactor(0).setDepth(-90);
    this.add.circle(sunX, 90, 38, 0xffd178, 0.35).setScrollFactor(0).setDepth(-90);
    this.add.circle(sunX, 90, 26, 0xfff0bd).setScrollFactor(0).setDepth(-90);

    this.mountainLayer(0.2, 0x8a6a58, 260, 480, 11, -70);
    this.mountainLayer(0.45, 0x967157, 180, 340, 23, -60);
  }

  mountainLayer(factor, color, minH, maxH, seed, depth) {
    const r = rng(seed);
    const g = this.add.graphics().setScrollFactor(factor, 1).setDepth(depth);
    g.fillStyle(color, 1);

    const span = WORLD_W * factor + 1400;
    let x = -300;

    while (x < span) {
      const w = 500 + r() * 400;
      const h = minH + r() * (maxH - minH);
      g.fillTriangle(x, G + 20, x + w / 2, G - h, x + w, G + 20);
      x += w * 0.6;
    }
  }

  buildInput() {
    this.touchControls = new TouchControls(this);
    this.cursors = this.input.keyboard.createCursorKeys();

    const keys = Phaser.Input.Keyboard.KeyCodes;
    this.space = this.input.keyboard.addKey(keys.SPACE);
    this.escape = this.input.keyboard.addKey(keys.ESC);
    this.hoodKey = this.input.keyboard.addKey(keys.H);
    this.maskKey = this.input.keyboard.addKey(keys.M);
  }

  buildGround() {
    const edges = [0];
    for (const [x, w] of PITS) {
      edges.push(x, x + w);
    }
    edges.push(WORLD_W);

    for (let i = 0; i < edges.length; i += 2) {
      const x0 = edges[i];
      const x1 = edges[i + 1];
      const cx = (x0 + x1) / 2;

      const ground = this.add.rectangle(cx, G + 35, x1 - x0, 70, 0x9d6436);
      this.physics.add.existing(ground, true);
      this.groundBodies.push(ground);

      this.add.rectangle(cx, G + 6, x1 - x0, 12, 0xc98b4b);
    }

    for (const [x, w] of PITS) {
      this.add.rectangle(
        x + w / 2,
        (G + WORLD_H + 200) / 2,
        w,
        WORLD_H + 200 - G,
        0x2a1a14
      ).setDepth(-20);
    }
  }

  buildAreaDecor() {
    const r = rng(7);
    const onGround = x => !PITS.some(([px, w]) => x > px - 60 && x < px + w + 60);

    // Dunas (entrada y dunas abiertas)
    const dunes = this.add.graphics().setDepth(-50);
    for (let x = 0; x < 7500; x += 360) {
      const big = x >= 3000;
      dunes.fillStyle(r() > 0.5 ? 0xb97849 : 0xd09a61, 1);
      dunes.fillEllipse(
        x + r() * 100,
        G + 10,
        (big ? 560 : 380) + r() * 120,
        (big ? 200 : 120) + r() * 50
      );
    }

    // Cactus
    for (let x = 500; x < 7200; x += 260 + r() * 200) {
      if (!onGround(x)) continue;
      const h = 40 + r() * 40;
      const c = 0x5b7f3a;
      this.add.rectangle(x, G - h / 2, 10, h, c).setDepth(-15);
      this.add.rectangle(x - 9, G - h * 0.55, 10, 4, c).setDepth(-15);
      this.add.rectangle(x - 12, G - h * 0.55 - 7, 4, 12, c).setDepth(-15);
      this.add.rectangle(x + 9, G - h * 0.7, 10, 4, c).setDepth(-15);
      this.add.rectangle(x + 12, G - h * 0.7 - 7, 4, 12, c).setDepth(-15);
    }

    // Paredes del cañón
    const walls = this.add.graphics().setDepth(-45);
    let wx = 7500;
    while (wx < 11500) {
      const w = 120 + r() * 140;
      const h = 350 + r() * 600;

      if (onGround(wx + w / 2)) {
        walls.fillStyle(0x7a4f3a, 1);
        walls.fillRect(wx, G - h, w, h);
        walls.fillStyle(0xbc7648, 1);
        walls.fillRect(wx, G - h, w, 14);
      }

      wx += w + 80 + r() * 260;
    }

    // Ruinas de fondo
    const ruins = this.add.graphics().setDepth(-45);
    for (let x = 11600; x < 16000; x += 200 + r() * 160) {
      if (!onGround(x)) continue;
      const w = 40 + r() * 30;
      const h = 100 + r() * 180;
      ruins.fillStyle(0x76503c, 1);
      ruins.fillRect(x, G - h, w, h);
      ruins.fillStyle(0xb17a55, 1);
      ruins.fillRect(x - 6, G - h - 10, w + 12, 10);
    }

    // Pirámides de la zona final
    const pyramids = this.add.graphics().setDepth(-45);
    for (const px of [16300, 17100, 17900]) {
      pyramids.fillStyle(0x9b5738, 1);
      pyramids.fillTriangle(px - 320, G, px, G - 520, px + 320, G);
      pyramids.fillStyle(0xb06a45, 1);
      pyramids.fillTriangle(px, G - 520, px + 320, G, px + 40, G);
    }

    // Nombres de las zonas
    for (const area of AREAS) {
      neonText(this, area.from + 80, G - 380, area.name, 56, {
        originX: 0,
        originY: 0.5
      }).setAlpha(0.35).setDepth(-30);
    }
  }

  addPlatform(cx, y, w) {
    const platform = this.add.rectangle(cx, y, w, 18, 0xb56f3d);
    this.physics.add.existing(platform, true);

    // Plataforma de un solo sentido: se puede atravesar desde abajo
    platform.body.checkCollision.down = false;
    platform.body.checkCollision.left = false;
    platform.body.checkCollision.right = false;

    this.add.rectangle(cx, y - 9, w, 5, 0xe0ad68);
    this.platforms.push(platform);

    const count = w >= 280 ? 3 : (w >= 200 ? 2 : 1);

    for (let i = 0; i < count; i++) {
      const offset = count === 1 ? 0 : (i - (count - 1) / 2) * (w * 0.35);
      const coin = this.coinGroup.create(cx + offset, y - 34, "coin");
      coin.setData("id", this.totalCoins);
      coin.setScale(2).refreshBody();
      this.totalCoins++;
    }

    return platform;
  }

  buildPlatforms() {
    const stairsUp = (x, y, n, dx, dy, w) => {
      for (let i = 0; i < n; i++) this.addPlatform(x + i * dx, y - i * dy, w);
    };

    const stairsDown = (x, y, n, dx, dy, w) => {
      for (let i = 0; i < n; i++) this.addPlatform(x + i * dx, y + i * dy, w);
    };

    const arc = (x, y, n, dx, w, amp) => {
      for (let i = 0; i < n; i++) {
        this.addPlatform(
          x + i * dx,
          y - Math.sin((i / (n - 1)) * Math.PI) * amp,
          w
        );
      }
    };

    // ENTRADA
    this.addPlatform(400, G - 70, 120);
    this.addPlatform(700, G - 90, 160);
    this.addPlatform(1000, G - 150, 160);
    this.addPlatform(1300, G - 90, 160);
    this.addPlatform(2200, G - 110, 180);
    this.addPlatform(2450, G - 170, 160);
    this.addPlatform(2700, G - 110, 180);

    // DUNAS ABIERTAS
    stairsUp(3250, G - 90, 5, 250, 85, 150);
    this.addPlatform(4450, G - 520, 140);
    this.addPlatform(4600, G - 430, 320);
    stairsDown(4950, G - 345, 4, 250, 85, 150);
    arc(5900, G - 120, 5, 240, 150, 80);
    this.addPlatform(7050, G - 160, 200);

    // CAÑÓN
    stairsUp(7700, G - 90, 8, 200, 100, 140);
    this.addPlatform(9800, G - 790, 1000);
    stairsDown(10500, G - 700, 4, 240, 170, 150);

    // RUINAS
    const heights = [130, 220, 310, 400, 310, 220, 310, 400, 490, 400, 310, 220];

    heights.forEach((h, i) => {
      const cx = 12000 + i * 260;
      const top = G - h;

      this.addPlatform(cx, top, 140);

      this.add.rectangle(cx, (top + 9 + G) / 2, 40, G - top - 9, 0x76503c).setDepth(-20);
      this.add.rectangle(cx, top + 9, 64, 10, 0xb17a55).setDepth(-20);
    });

    this.addPlatform(15200, G - 200, 300);
    this.addPlatform(15650, G - 130, 250);

    // ZONA FINAL
    stairsUp(16100, G - 90, 6, 260, 90, 140);
    arc(17650, G - 540, 4, 250, 140, 60);
  }

  buildCheckpoints() {
    for (const x of CHECKPOINTS) {
      this.add.rectangle(x, G - 35, 4, 70, 0x4a3a30);
      const flag = this.add.rectangle(x + 14, G - 60, 24, 14, 0xa92e32);
      this.checkpoints.push({ x, flag, active: false });
    }
  }

  buildGoal() {
    this.add.rectangle(GOAL_X, G - 90, 6, 180, 0xe8e0d0);
    this.add.rectangle(GOAL_X + 22, G - 160, 40, 26, 0xf2c14e);
  }

  buildPlayer() {
    createHeroTextures(this);
    createHeroAnimations(this);

    this.player = this.physics.add.sprite(100, G - 80, "hero_00_idle_0");

    this.player.body.setCollideWorldBounds(true);
    this.player.body.setGravityY(900);
    this.player.body.setSize(12, 52);
    this.player.body.setOffset(10, 3);

    this.physics.add.collider(this.player, this.groundBodies);
    this.physics.add.collider(this.player, this.platforms);

    this.physics.add.overlap(this.player, this.coinGroup, (player, coin) => {
      this.collected.add(coin.getData("id"));
      coin.disableBody(true, true);
      this.coinCount = this.collected.size;
      this.updateHud();
    });

    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setFollowOffset(-100, 0);
    this.cameras.main.setDeadzone(60, 140);
  }

  buildHud() {
    this.hud = neonText(this, 20, 20, "", 18, { originX: 0, originY: 0 })
      .setPadding(8)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(100);

    this.updateHud();
  }

  updateHud() {
    this.hud.setText(`MONEDAS ${this.coinCount}/${this.totalCoins}`);
  }

  // Guardado
  getSaveData() {
    return {
      map: this.scene.key,
      checkpointX: this.lastCheckpointX,
      coins: Array.from(this.collected),
      hood: this.hood,
      mask: this.mask
    };
  }

  applySave() {
    const save = SaveGame.read();

    if (!save || save.map !== this.scene.key) return;

    if (typeof save.checkpointX === "number") {
      this.lastCheckpointX = save.checkpointX;
      this.respawn = { x: save.checkpointX, y: G - 80 };
      this.player.setPosition(save.checkpointX, G - 80);

      for (const cp of this.checkpoints) {
        if (cp.x <= save.checkpointX) {
          cp.active = true;
          cp.flag.setFillStyle(0x3fbf5f);
        }
      }
    }

    const ids = new Set(save.coins || []);

    this.coinGroup.getChildren().forEach(coin => {
      if (ids.has(coin.getData("id"))) {
        this.collected.add(coin.getData("id"));
        coin.disableBody(true, true);
      }
    });

    this.coinCount = this.collected.size;
    this.hood = !!save.hood;
    this.mask = !!save.mask;

    this.updateHud();
  }

  showBanner(text) {
    const banner = neonText(this, 400, 110, text, 30)
      .setPadding(12)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(200);

    this.tweens.add({
      targets: banner,
      alpha: 0,
      delay: 1800,
      duration: 600,
      onComplete: () => banner.destroy()
    });
  }

  respawnPlayer() {
    this.player.setPosition(this.respawn.x, this.respawn.y);
    this.player.body.setVelocity(0, 0);
    this.cameras.main.flash(200, 0, 0, 0);
  }

  finishLevel() {
    this.finished = true;
    this.player.body.setVelocityX(0);
    this.playHero("idle");

    SaveGame.clear();

    neonText(
      this,
      400,
      200,
      `¡NIVEL COMPLETADO!\nMONEDAS: ${this.coinCount}/${this.totalCoins}`,
      30
    )
      .setPadding(14)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(300);

    this.time.delayedCall(3500, () => {
      this.scene.start("MenuScene");
    });
  }

  update(time, delta) {
    if (this.finished) return;

    super.update(time, delta);

    const x = this.player.x;

    const areaIndex = AREAS.findIndex(a => x >= a.from && x < a.to);
    if (areaIndex !== -1 && areaIndex !== this.currentArea) {
      this.currentArea = areaIndex;
      this.showBanner(AREAS[areaIndex].name);
    }

    for (const cp of this.checkpoints) {
      if (!cp.active && Math.abs(x - cp.x) < 50 && this.player.y > G - 250) {
        cp.active = true;
        cp.flag.setFillStyle(0x3fbf5f);
        this.respawn = { x: cp.x, y: G - 80 };
        this.lastCheckpointX = cp.x;
        SaveGame.write(this.getSaveData());
      }
    }

    if (this.player.y > WORLD_H + 60) {
      this.respawnPlayer();
    }

    if (x > GOAL_X - 20) {
      this.finishLevel();
    }
  }
        }
