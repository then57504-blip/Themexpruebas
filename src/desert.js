import { TouchControls } from "./touch-controls.js";

export class DesertScene extends Phaser.Scene {
  constructor() {
    super("DesertScene");
  }

  create() {
    const worldWidth = 3600;
    const worldHeight = 450;
    const groundY = 405;

    this.cameras.main.setBackgroundColor("#d69d57");

    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

    // Controles
    this.touchControls = new TouchControls(this);
    this.cursors = this.input.keyboard.createCursorKeys();

    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    this.escape = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    // ZONA 1: Entrada — cielo y dunas
    this.createSky(0, 800);
    this.createDuneZone(0, 800, "ENTRADA");

    // ZONA 2: Dunas abiertas
    this.createSky(800, 800);
    this.createDuneZone(800, 800, "DUNAS ABIERTAS");

    // ZONA 3: Cañón
    this.createSky(1600, 800);
    this.createCanyonZone(1600, 800);

    // ZONA 4: Ruinas
    this.createSky(2400, 800);
    this.createRuinsZone(2400, 800);

    // ZONA 5: Zona final
    this.createSky(3200, 400);
    this.createFinalZone(3200, 400);

    // Suelo largo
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

    // Plataforma inicial
    this.createPlatform(660, 300, 160);

    // Plataforma del cañón
    this.createPlatform(1780, 280, 150);
    this.createPlatform(1950, 220, 120);

    // Plataforma de las ruinas
    this.createPlatform(2550, 300, 140);
    this.createPlatform(2740, 240, 130);

    // Plataforma final
    this.createPlatform(3320, 290, 160);

    // Personaje temporal
    this.player = this.add.rectangle(
      100,
      300,
      40,
      60,
      0x4ea7d8
    );

    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);
    this.player.body.setGravityY(900);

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
    this.add.text(20, 20, "DESIERTO", {
      fontSize: "24px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(8).setScrollFactor(0);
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

    // Sol fijo en cada zona
    const sunX = startX + zoneWidth * 0.78;
    this.add.circle(sunX, 90, 55, 0xffd69a, 0.18);
    this.add.circle(sunX, 90, 38, 0xffd178, 0.35);
    this.add.circle(sunX, 90, 26, 0xfff0bd);

    // Montañas lejanas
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

  createDuneZone(startX, zoneWidth, title) {
    const dunes = this.add.graphics();

    dunes.fillStyle(0xb97849, 1);
    dunes.fillEllipse(startX + 180, 330, 390, 150);
    dunes.fillEllipse(startX + 500, 340, 430, 145);

    dunes.fillStyle(0xd09a61, 1);
    dunes.fillEllipse(startX + 380, 355, 520, 125);

    this.add.text(startX + 30, 310, title, {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
  }

  createCanyonZone(startX, zoneWidth) {
    const canyon = this.add.graphics();

    canyon.fillStyle(0x7a4f3a, 1);
    canyon.fillRect(startX + 80, 230, 130, 128);
    canyon.fillRect(startX + 590, 190, 150, 168);

    canyon.fillStyle(0xbc7648, 1);
    canyon.beginPath();
    canyon.moveTo(startX + 0, 358);
    canyon.lineTo(startX + 150, 230);
    canyon.lineTo(startX + 260, 358);
    canyon.closePath();
    canyon.fillPath();

    this.add.text(startX + 30, 310, "CAÑÓN", {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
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

    this.add.text(startX + 30, 310, "RUINAS", {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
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

    this.add.text(startX + 30, 310, "ZONA FINAL", {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
  }

  createPlatform(x, y, width) {
    if (!this.platforms) {
      this.platforms = [];
    }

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

  update() {
    let horizontalMovement = 0;

    if (
      this.cursors.left.isDown ||
      this.touchControls.moveLeft
    ) {
      horizontalMovement = -220;
    } else if (
      this.cursors.right.isDown ||
      this.touchControls.moveRight
    ) {
      horizontalMovement = 220;
    }

    this.player.body.setVelocityX(horizontalMovement);

    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.space) ||
      this.touchControls.consumeJump();

    if (
      jumpPressed &&
      this.player.body.blocked.down
    ) {
      this.player.body.setVelocityY(-500);
    }

    if (Phaser.Input.Keyboard.JustDown(this.escape)) {
      this.scene.start("MenuScene");
    }
  }
      }
