import { TouchControls } from "./touch-controls.js";

export class DesertScene extends Phaser.Scene {
  constructor() {
    super("DesertScene");
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;

    // Cielo
    const sky = this.add.graphics();
    sky.fillGradientStyle(
      0xf7b56b,
      0xf7b56b,
      0x6f6674,
      0x6f6674,
      1
    );
    sky.fillRect(0, 0, width, height);

    // Sol
    this.add.circle(650, 90, 58, 0xffd69a, 0.18);
    this.add.circle(650, 90, 42, 0xffd178, 0.35);
    this.add.circle(650, 90, 28, 0xfff0bd);

    // Montañas
    const mountains = this.add.graphics();
    mountains.fillStyle(0x967157, 1);

    mountains.beginPath();
    mountains.moveTo(-30, 335);
    mountains.lineTo(120, 180);
    mountains.lineTo(250, 335);
    mountains.closePath();
    mountains.fillPath();

    mountains.beginPath();
    mountains.moveTo(170, 335);
    mountains.lineTo(350, 145);
    mountains.lineTo(540, 335);
    mountains.closePath();
    mountains.fillPath();

    mountains.beginPath();
    mountains.moveTo(430, 335);
    mountains.lineTo(650, 185);
    mountains.lineTo(830, 335);
    mountains.closePath();
    mountains.fillPath();

    // Dunas
    const dunes = this.add.graphics();

    dunes.fillStyle(0xb97849, 1);
    dunes.fillEllipse(120, 330, 380, 150);
    dunes.fillEllipse(430, 345, 450, 150);
    dunes.fillEllipse(760, 330, 390, 160);

    dunes.fillStyle(0xd09a61, 1);
    dunes.fillEllipse(260, 355, 520, 130);
    dunes.fillEllipse(650, 360, 500, 115);

    // Suelo
    const ground = this.add.rectangle(width / 2, 405, width, 90, 0x9d6436);
    this.physics.add.existing(ground, true);

    const groundTop = this.add.rectangle(width / 2, 358, width, 12, 0xc98b4b);
    this.physics.add.existing(groundTop, true);

    // Textura y grietas
    const texture = this.add.graphics();
    texture.fillStyle(0xd0a265, 1);

    for (let x = 20; x < width; x += 70) {
      texture.fillEllipse(x, 390, 18, 5);
    }

    texture.lineStyle(3, 0x7f502f, 0.8);
    texture.beginPath();
    texture.moveTo(220, 405);
    texture.lineTo(245, 398);
    texture.lineTo(258, 405);
    texture.moveTo(545, 388);
    texture.lineTo(565, 397);
    texture.lineTo(590, 390);
    texture.strokePath();

    // Polvo
    this.dust = [];

    for (let i = 0; i < 18; i++) {
      const particle = this.add.circle(
        Phaser.Math.Between(0, width),
        Phaser.Math.Between(100, 345),
        Phaser.Math.Between(1, 3),
        0xf5d8a8,
        0.45
      );

      particle.dustSpeed = Phaser.Math.Between(5, 12);
      this.dust.push(particle);
    }

    // Plataformas sólidas
    this.platforms = [];

    this.createPlatform(320, 300, 150);
    this.createPlatform(560, 245, 130);
    this.createPlatform(720, 315, 100);

    // Personaje temporal
    this.player = this.add.rectangle(100, 300, 40, 60, 0x4ea7d8);
    this.physics.add.existing(this.player);

    this.player.body.setCollideWorldBounds(true);
    this.player.body.setGravityY(900);

    this.physics.add.collider(this.player, groundTop);
    this.physics.add.collider(this.player, this.platforms);

    // Controles
    this.cursors = this.input.keyboard.createCursorKeys();
    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );
    this.escape = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    this.touchControls = new TouchControls(this);

    this.add.text(20, 20, "DESIERTO", {
      fontSize: "24px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(8);
  }

  createPlatform(x, y, platformWidth) {
    const platform = this.add.rectangle(
      x,
      y,
      platformWidth,
      18,
      0xb56f3d
    );

    this.physics.add.existing(platform, true);

    this.add.rectangle(
      x,
      y - 9,
      platformWidth,
      5,
      0xe0ad68
    );

    this.platforms.push(platform);
  }

  update(time, delta) {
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

    for (const particle of this.dust) {
      particle.x += particle.dustSpeed * (delta / 1000);

      if (particle.x > this.scale.width + 10) {
        particle.x = -10;
      }
    }
  }
  }
