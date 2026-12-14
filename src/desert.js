import { TouchControls } from "./touch-controls.js";
import { SaveGame } from "./settings.js";
import { GREEN_CSS, FONT, neonText } from "./ui-theme.js";
import {
  createHeroTextures,
  createHeroAnimations,
  heroVariant
} from "./hero-sprites.js";

export class DesertScene extends Phaser.Scene {
  constructor(key = "DesertScene") {
    super(key);
  }

  init(data) {
    this.loadRequested = !!(data && data.load);
  }

  create() {
    const worldWidth = 6000;
    const worldHeight = 450;
    const groundY = 405;

    this.platforms = [];
    this.hood = false;
    this.mask = false;
    this.wasOnGround = false;
    this.landUntil = 0;
    this.prevVy = 0;

    this.cameras.main.setBackgroundColor("#d69d57");

    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

    // Sol fijo
    const sunX = this.scale.width * 0.78;

    this.add.circle(sunX, 90, 55, 0xffd69a, 0.18)
      .setScrollFactor(0)
      .setDepth(10);

    this.add.circle(sunX, 90, 38, 0xffd178, 0.35)
      .setScrollFactor(0)
      .setDepth(11);

    this.add.circle(sunX, 90, 26, 0xfff0bd)
      .setScrollFactor(0)
      .setDepth(12);

    // Controles
    this.touchControls = new TouchControls(this);
    this.cursors = this.input.keyboard.createCursorKeys();

    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    this.escape = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    this.hoodKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.H
    );

    this.maskKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.M
    );

    this.registerPauseHooks();

    // Zonas
    this.createSky(0, 1200);
    this.createDuneZone(0, 1200, "ENTRADA");

    this.createSky(1200, 1400);
    this.createDuneZone(1200, 1400, "DUNAS ABIERTAS");

    this.createSky(2600, 1200);
    this.createCanyonZone(2600, 1200);

    this.createSky(3800, 1400);
    this.createRuinsZone(3800, 1400);

    this.createSky(5200, 800);
    this.createFinalZone(5200, 800);

    // Suelo
    const ground = this.add.rectangle(
      worldWidth / 2,
      groundY,
      worldWidth,
      90,
      0x9d6436
    );

    this.physics.add.existing(ground, true);

    const groundTop = this.add.rectangle(
      worldWidth / 2,
      358,
      worldWidth,
      12,
      0xc98b4b
    );

    this.physics.add.existing(groundTop, true);

    // Plataformas
    this.createPlatform(820, 300, 220);
    this.createPlatform(1060, 235, 150);

    this.createPlatform(1450, 300, 180);
    this.createPlatform(1700, 230, 180);
    this.createPlatform(2050, 180, 140);

    this.createPlatform(2780, 300, 180);
    this.createPlatform(3000, 240, 150);
    this.createPlatform(3350, 180, 160);

    this.createPlatform(3950, 300, 180);
    this.createPlatform(4220, 250, 140);
    this.createPlatform(4580, 190, 180);

    this.createPlatform(5350, 290, 180);
    this.createPlatform(5570, 230, 150);

    // Personaje
    createHeroTextures(this);
    createHeroAnimations(this);

    this.player = this.physics.add.sprite(
      100,
      300,
      "hero_00_idle_0"
    );

    this.player.body.setCollideWorldBounds(true);
    this.player.body.setGravityY(900);
    this.player.body.setSize(12, 52);
    this.player.body.setOffset(10, 3);

    this.physics.add.collider(this.player, groundTop);
    this.physics.add.collider(this.player, this.platforms);

    // Cámara
    this.cameras.main.startFollow(
      this.player,
      true,
      0.08,
      0.08
    );

    this.cameras.main.setFollowOffset(-100, 0);

    // Título fijo
    neonText(this, 20, 20, "DESIERTO", 20, { originX: 0, originY: 0 })
      .setPadding(8)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(100);

    if (this.loadRequested) {
      this.applySave();
    }
  }

  // Pausa
  registerPauseHooks() {
    this.ignoreEscUntil = 0;

    if (this.onResume) {
      this.events.off("resume", this.onResume);
    }

    this.onResume = () => {
      this.ignoreEscUntil = performance.now() + 300;
      this.touchControls.rebuild();
    };

    this.events.on("resume", this.onResume);
  }

  openPause() {
    if (this.scene.isPaused()) return;

    this.touchControls.reset();
    this.scene.launch("PauseScene", { from: this.scene.key });
    this.scene.pause();
  }

  // Guardado
  getSaveData() {
    return {
      map: this.scene.key,
      x: Math.round(this.player.x),
      y: Math.round(this.player.y),
      hood: this.hood,
      mask: this.mask
    };
  }

  applySave() {
    const save = SaveGame.read();

    if (!save || save.map !== this.scene.key) return;

    this.hood = !!save.hood;
    this.mask = !!save.mask;

    if (typeof save.x === "number" && typeof save.y === "number") {
      this.player.setPosition(save.x, Math.min(save.y, 300));
    }
  }

  createSky(startX, zoneWidth) {
    const sky = this.add.graphics();

    sky.fillGradientStyle(
      0xf4b168,
      0xf4b168,
      0x746976,
      0x746976,
      1
    );

    sky.fillRect(startX, 0, zoneWidth, 358);

    const mountains = this.add.graphics();
    mountains.fillStyle(0x967157, 1);

    mountains.beginPath();
    mountains.moveTo(startX - 20, 330);
    mountains.lineTo(startX + zoneWidth * 0.25, 165);
    mountains.lineTo(startX + zoneWidth * 0.48, 330);
    mountains.closePath();
    mountains.fillPath();

    mountains.beginPath();
    mountains.moveTo(startX + zoneWidth * 0.35, 330);
    mountains.lineTo(startX + zoneWidth * 0.68, 185);
    mountains.lineTo(startX + zoneWidth + 20, 330);
    mountains.closePath();
    mountains.fillPath();
  }

  zoneLabel(x, y, text) {
    this.add.text(x, y, text, {
      fontFamily: FONT,
      fontSize: "18px",
      fontStyle: "bold",
      color: GREEN_CSS,
      backgroundColor: "#0b0b14"
    }).setPadding(6);
  }

  createDuneZone(startX, zoneWidth, title) {
    const dunes = this.add.graphics();

    dunes.fillStyle(0xb97849, 1);
    dunes.fillEllipse(startX + 180, 330, 390, 150);
    dunes.fillEllipse(startX + 500, 340, 430, 145);

    dunes.fillStyle(0xd09a61, 1);
    dunes.fillEllipse(startX + 380, 355, 520, 125);

    this.zoneLabel(startX + 30, 310, title);
  }

  createCanyonZone(startX, zoneWidth) {
    const canyon = this.add.graphics();

    canyon.fillStyle(0x7a4f3a, 1);
    canyon.fillRect(startX + 80, 230, 130, 128);
    canyon.fillRect(startX + 590, 190, 150, 168);

    canyon.fillStyle(0xbc7648, 1);
    canyon.beginPath();
    canyon.moveTo(startX, 358);
    canyon.lineTo(startX + 150, 230);
    canyon.lineTo(startX + 260, 358);
    canyon.closePath();
    canyon.fillPath();

    this.zoneLabel(startX + 30, 310, "CAÑÓN");
  }

  createRuinsZone(startX, zoneWidth) {
    const ruins = this.add.graphics();

    ruins.fillStyle(0x76503c, 1);
    ruins.fillRect(startX + 100, 220, 70, 138);
    ruins.fillRect(startX + 170, 260, 120, 98);
    ruins.fillRect(startX + 520, 180, 90, 178);

    ruins.fillStyle(0xb17a55, 1);
    ruins.fillRect(startX + 110, 210, 50, 12);
    ruins.fillRect(startX + 530, 170, 70, 12);

    this.zoneLabel(startX + 30, 310, "RUINAS");
  }

  createFinalZone(startX, zoneWidth) {
    const finalArea = this.add.graphics();

    finalArea.fillStyle(0xd4a366, 1);
    finalArea.fillEllipse(startX + 180, 330, 360, 150);

    finalArea.fillStyle(0x9b5738, 1);
    finalArea.fillTriangle(
      startX + 70,
      358,
      startX + 240,
      210,
      startX + 320,
      358
    );

    this.zoneLabel(startX + 30, 310, "ZONA FINAL");
  }

  createPlatform(x, y, width) {
    const platform = this.add.rectangle(
      x,
      y,
      width,
      18,
      0xb56f3d
    );

    this.physics.add.existing(platform, true);

    this.add.rectangle(
      x,
      y - 9,
      width,
      5,
      0xe0ad68
    );

    this.platforms.push(platform);
  }

  playHero(name) {
    const variant = heroVariant(this.hood, this.mask);
    this.player.anims.play(`hero_${variant}_${name}`, true);
  }

  update(time, delta) {
    const escPressed = Phaser.Input.Keyboard.JustDown(this.escape);

    if (escPressed && performance.now() > this.ignoreEscUntil) {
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

    const body = this.player.body;
    const dt = delta / 1000;

    const MAX_SPEED = 220;
    const GROUND_ACCEL = 1500;
    const AIR_ACCEL = 900;
    const FRICTION = 1800;

    let dir = 0;

    if (this.cursors.left.isDown || this.touchControls.moveLeft) {
      dir = -1;
    } else if (this.cursors.right.isDown || this.touchControls.moveRight) {
      dir = 1;
    }

    if (dir !== 0) {
      this.player.setFlipX(dir < 0);
    }

    const onGround = body.blocked.down || body.touching.down;

    const target = dir * MAX_SPEED;
    const rate = dir === 0
      ? FRICTION
      : (onGround ? GROUND_ACCEL : AIR_ACCEL);

    let vx = body.velocity.x;

    if (vx < target) {
      vx = Math.min(vx + rate * dt, target);
    } else if (vx > target) {
      vx = Math.max(vx - rate * dt, target);
    }

    body.setVelocityX(vx);

    const touchJump = this.touchControls.consumeJump();

    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.space) ||
      touchJump;

    if (jumpPressed && onGround) {
      body.setVelocityY(-500);
    }

    if (!this.wasOnGround && onGround && this.prevVy > 250) {
      this.landUntil = time + 130;
    }

    this.wasOnGround = onGround;
    this.prevVy = body.velocity.y;

    const speed = Math.abs(body.velocity.x);
    const skidding =
      onGround && dir !== 0 &&
      Math.sign(body.velocity.x) === -dir &&
      speed > 90;

    if (!onGround) {
      if (body.velocity.y < 0) {
        this.playHero("jump");
      } else {
        this.playHero("fall");
      }
    } else if (time < this.landUntil && dir === 0) {
      this.playHero("land");
    } else if (skidding) {
      this.playHero("skid");
    } else if (speed > 150) {
      this.playHero("run");
    } else if (speed > 20) {
      this.playHero("walk");
    } else {
      this.playHero("idle");
    }
  }
  }
