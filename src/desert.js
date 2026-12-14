import { TouchControls } from "./touch-controls.js";
import { SaveGame } from "./settings.js";
import { GREEN_CSS, FONT, neonText } from "./ui-theme.js";
import {
  createHeroTextures,
  createHeroAnimations,
  heroVariant
} from "./hero-sprites.js";

// Cuerpo de colisión del héroe (el sprite mide 64x112)
export const HERO_BODY = { w: 22, h: 100, offX: 21, offY: 12 };

const GRAVITY = 1100;
const MAX_SPEED = 230;
const GROUND_ACCEL = 1600;
const AIR_ACCEL = 950;
const FRICTION = 1900;
const JUMP_V = -640;
const AIR_JUMP_V = -570;
const WALL_JUMP_V = -610;
const WALL_JUMP_X = 270;
const CLIMB_SPEED = 115;
const SLIDE_SPEED = 55;
const FAST_SLIDE_SPEED = 210;
const COYOTE_MS = 110;
const BUFFER_MS = 130;

export class DesertScene extends Phaser.Scene {
  constructor(key = "DesertScene") {
    super(key);
  }

  init(data) {
    this.loadRequested = !!(data && data.load);
  }

  initHeroState() {
    this.hood = false;
    this.mask = false;
    this.wasOnGround = false;
    this.landUntil = 0;
    this.prevVy = 0;

    this.airJumps = 1;
    this.coyoteUntil = 0;
    this.jumpBufferUntil = 0;
    this.isJumping = false;
    this.controlLockUntil = 0;
    this.noGrabUntil = 0;
    this.spinUntil = 0;
    this.spinTween = null;

    this.clinging = false;
    this.clingSide = 0;
    this.clingCol = null;

    this.columns = [];
    this.columnBodies = [];
  }

  create() {
    const worldWidth = 6000;
    const worldHeight = 450;
    const groundY = 405;

    this.platforms = [];
    this.initHeroState();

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

    // Columnas de las ruinas (se pueden agarrar y trepar)
    this.addColumn(4100, 220, 352, 36);
    this.addColumn(4400, 120, 352, 36);
    this.addColumn(4800, 160, 352, 36);

    // Personaje
    this.createPlayer(100, 250);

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

    this.showBanner(
      "DOBLE SALTO: SALTA OTRA VEZ EN EL AIRE\nCOLUMNAS: SALTA HACIA ELLAS Y MANTÉN LA DIRECCIÓN",
      13,
      80,
      4200
    );

    if (this.loadRequested) {
      this.applySave();
    }
  }

  // ---------- Personaje ----------
  createPlayer(x, y) {
    createHeroTextures(this);
    createHeroAnimations(this);

    this.player = this.physics.add.sprite(x, y, "hero_00_idle_0");
    this.player.setDepth(5);

    const body = this.player.body;
    body.setCollideWorldBounds(true);
    body.setGravityY(GRAVITY);
    body.setSize(HERO_BODY.w, HERO_BODY.h, false);
    body.setOffset(HERO_BODY.offX, HERO_BODY.offY);
    body.setMaxVelocity(420, 900);

    if (this.columnBodies.length > 0) {
      this.physics.add.collider(this.player, this.columnBodies);
    }

    return this.player;
  }

  // Columna sólida que se puede agarrar y trepar
  addColumn(cx, top, bottom, w = 36, withCap = true) {
    const h = bottom - top;

    const body = this.add.rectangle(cx, top + h / 2, w, h, 0x8a5e44);
    body.setDepth(-12);
    this.physics.add.existing(body, true);

    const g = this.add.graphics().setDepth(-11);
    g.fillStyle(0xa57656, 1);
    g.fillRect(cx - w / 2, top, w * 0.28, h);
    g.fillStyle(0x6b4632, 1);
    g.fillRect(cx + w / 2 - w * 0.22, top, w * 0.22, h);
    g.fillStyle(0x5a3a28, 1);

    for (let y = top + 36; y < bottom - 6; y += 36) {
      g.fillRect(cx - w / 2, y, w, 3);
    }

    if (withCap) {
      g.fillStyle(0xc08a62, 1);
      g.fillRect(cx - w / 2 - 4, top - 6, w + 8, 10);
      g.fillStyle(0x8a5e44, 1);
      g.fillRect(cx - w / 2 - 4, top + 2, w + 8, 2);
    }

    this.columns.push({
      x0: cx - w / 2,
      x1: cx + w / 2,
      top,
      bottom
    });
    this.columnBodies.push(body);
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
      this.player.setPosition(save.x, Math.min(save.y, 250));
    }
  }

  // ---------- Decorado ----------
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

  // Plataforma de un solo sentido: se atraviesa desde abajo
  createPlatform(x, y, width) {
    const platform = this.add.rectangle(
      x,
      y,
      width,
      18,
      0xb56f3d
    );

    this.physics.add.existing(platform, true);

    platform.body.checkCollision.down = false;
    platform.body.checkCollision.left = false;
    platform.body.checkCollision.right = false;

    this.add.rectangle(
      x,
      y - 9,
      width,
      5,
      0xe0ad68
    );

    this.platforms.push(platform);
  }

  // ---------- Avisos y efectos ----------
  showBanner(text, size = 30, y = 110, delay = 1800) {
    const banner = neonText(this, 400, y, text, size)
      .setPadding(12)
      .setBackgroundColor("#0b0b14")
      .setScrollFactor(0)
      .setDepth(200);

    this.tweens.add({
      targets: banner,
      alpha: 0,
      delay,
      duration: 600,
      onComplete: () => banner.destroy()
    });
  }

  dust(x, y, count = 6, spread = 34) {
    for (let i = 0; i < count; i++) {
      const k = i - (count - 1) / 2;
      const p = this.add.rectangle(x + k * 3, y - 2, 6, 6, 0xf0d9a8, 0.9);
      p.setDepth(4);

      this.tweens.add({
        targets: p,
        x: x + k * (spread / count) * 2,
        y: y - 6 - Math.random() * 12,
        alpha: 0,
        scale: 0.4,
        duration: 340,
        onComplete: () => p.destroy()
      });
    }
  }

  ring(x, y) {
    const ring = this.add.circle(x, y, 8, 0xffffff, 0);
    ring.setStrokeStyle(2, 0xffffff, 0.9);
    ring.setDepth(4);

    this.tweens.add({
      targets: ring,
      scale: 3.4,
      alpha: 0,
      duration: 320,
      onComplete: () => ring.destroy()
    });
  }

  // ---------- Mecánicas ----------
  playHero(name) {
    const variant = heroVariant(this.hood, this.mask);
    this.player.anims.play(`hero_${variant}_${name}`, true);
  }

  startSpin(time) {
    this.cancelSpin();
    this.spinUntil = time + 400;

    this.spinTween = this.tweens.add({
      targets: this.player,
      angle: this.player.flipX ? -360 : 360,
      duration: 400,
      ease: "Sine.easeOut",
      onComplete: () => {
        this.player.setAngle(0);
        this.spinTween = null;
      }
    });
  }

  cancelSpin() {
    if (this.spinTween) {
      this.spinTween.stop();
      this.spinTween = null;
    }

    this.spinUntil = 0;
    this.player.setAngle(0);
  }

  columnContact(side) {
    const b = this.player.body;

    for (const c of this.columns) {
      if (b.top >= c.bottom || b.bottom <= c.top + 4) continue;

      if (side > 0 && Math.abs(b.right - c.x0) <= 5) return c;
      if (side < 0 && Math.abs(b.left - c.x1) <= 5) return c;
    }

    return null;
  }

  startCling(col, side) {
    const body = this.player.body;

    this.cancelSpin();
    this.clinging = true;
    this.clingSide = side;
    this.clingCol = col;
    this.airJumps = 1;
    this.isJumping = false;

    body.setAllowGravity(false);
    body.setVelocity(0, 0);
    this.player.setFlipX(side < 0);
  }

  stopCling(push) {
    if (!this.clinging) return;

    const body = this.player.body;

    this.clinging = false;
    body.setAllowGravity(true);

    if (push) body.setVelocityX(-this.clingSide * 90);

    this.clingCol = null;
  }

  // Devuelve true si sigue agarrado
  updateCling(time, dir, onGround) {
    const body = this.player.body;
    const side = this.clingSide;
    const col = this.clingCol;

    if (onGround) {
      this.stopCling(false);
      return false;
    }

    // Soltarse
    if (dir === -side) {
      this.noGrabUntil = time + 250;
      this.stopCling(true);
      return false;
    }

    // Llegar arriba: impulso para subirse
    if (dir === side && body.bottom <= col.top + 16) {
      this.noGrabUntil = time + 350;
      this.stopCling(false);
      body.setVelocity(side * 150, -430);
      return false;
    }

    if (!this.columnContact(side)) {
      this.noGrabUntil = time + 150;
      this.stopCling(false);
      return false;
    }

    // Salto de pared
    if (this.jumpBufferUntil > time) {
      this.jumpBufferUntil = 0;
      this.noGrabUntil = time + 280;
      this.controlLockUntil = time + 220;
      this.stopCling(false);

      body.setVelocity(-side * WALL_JUMP_X, WALL_JUMP_V);
      this.airJumps = 1;
      this.isJumping = true;
      this.player.setFlipX(side > 0);
      this.dust(
        side > 0 ? body.right : body.left,
        body.bottom - 30,
        4,
        24
      );
      return false;
    }

    let vy = SLIDE_SPEED;

    if (dir === side) {
      vy = -CLIMB_SPEED;
    } else if (this.cursors.down.isDown) {
      vy = FAST_SLIDE_SPEED;
    }

    body.setVelocity(side * 40, vy);
    return true;
  }

  handleMenuInput() {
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
  }

  updateHero(time, delta) {
    const body = this.player.body;
    const dt = delta / 1000;
    const onGround = body.blocked.down || body.touching.down;

    let dir = 0;

    if (this.cursors.left.isDown || this.touchControls.moveLeft) {
      dir = -1;
    } else if (this.cursors.right.isDown || this.touchControls.moveRight) {
      dir = 1;
    }

    const jumpHeld =
      this.cursors.up.isDown ||
      this.space.isDown ||
      !!this.touchControls.pressed.jump;

    const touchJump = this.touchControls.consumeJump();

    if (
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.space) ||
      touchJump
    ) {
      this.jumpBufferUntil = time + BUFFER_MS;
    }

    if (onGround) {
      this.airJumps = 1;
      this.coyoteUntil = time + COYOTE_MS;
    }

    // Columnas
    if (this.clinging) {
      this.updateCling(time, dir, onGround);
    } else if (
      !onGround &&
      dir !== 0 &&
      time > this.noGrabUntil &&
      body.velocity.y > -150
    ) {
      const col = this.columnContact(dir);
      if (col) this.startCling(col, dir);
    }

    if (!this.clinging) {
      const locked = time < this.controlLockUntil;

      if (!locked) {
        if (dir !== 0) {
          this.player.setFlipX(dir < 0);
        }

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
      }

      // Saltos
      if (this.jumpBufferUntil > time) {
        if (onGround || time <= this.coyoteUntil) {
          body.setVelocityY(JUMP_V);
          this.jumpBufferUntil = 0;
          this.coyoteUntil = 0;
          this.isJumping = true;
          this.dust(this.player.x, body.bottom, 5, 30);
        } else if (this.airJumps > 0) {
          body.setVelocityY(AIR_JUMP_V);
          this.airJumps -= 1;
          this.jumpBufferUntil = 0;
          this.isJumping = true;
          this.startSpin(time);
          this.ring(this.player.x, body.bottom - 4);
        }
      }

      // Salto corto si se suelta el botón
      if (this.isJumping && !jumpHeld && body.velocity.y < -260) {
        body.setVelocityY(-260);
      }

      if (body.velocity.y >= 0) {
        this.isJumping = false;
      }
    }

    // Aterrizaje
    if (!this.wasOnGround && onGround && !this.clinging) {
      this.cancelSpin();

      if (this.prevVy > 250) {
        this.landUntil = time + 140;
        this.dust(this.player.x, body.bottom, 6, 40);
      }
    }

    this.wasOnGround = onGround;
    this.prevVy = body.velocity.y;

    this.updateHeroAnimation(time, onGround, dir);
  }

  updateHeroAnimation(time, onGround, dir) {
    const body = this.player.body;
    const speed = Math.abs(body.velocity.x);

    if (this.clinging) {
      this.playHero(body.velocity.y < -20 ? "climb" : "cling");
      return;
    }

    const skidding =
      onGround && dir !== 0 &&
      Math.sign(body.velocity.x) === -dir &&
      speed > 90;

    if (!onGround) {
      if (time < this.spinUntil) {
        this.playHero("djump");
      } else if (body.velocity.y < 0) {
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

  update(time, delta) {
    this.handleMenuInput();
    this.updateHero(time, delta);
  }
      }
