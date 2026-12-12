import { TouchControls } from "./touch-controls.js";

export class DesertScene extends Phaser.Scene {
  constructor() {
    super("DesertScene");
  }

  create() {
    const worldWidth = 1800;
    const worldHeight = 450;

    this.cameras.main.setBackgroundColor("#d69d57");

    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

    const ground = this.add.rectangle(
      worldWidth / 2,
      405,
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

    const platform = this.add.rectangle(
      680,
      300,
      180,
      18,
      0xb56f3d
    );

    this.physics.add.existing(platform, true);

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
    this.physics.add.collider(this.player, platform);

    this.touchControls = new TouchControls(this);

    this.cursors = this.input.keyboard.createCursorKeys();

    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    this.escape = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    this.cameras.main.startFollow(
      this.player,
      true,
      0.08,
      0.08
    );

    this.cameras.main.setFollowOffset(-100, 0);

    this.add.text(20, 20, "DESIERTO", {
      fontSize: "24px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(8).setScrollFactor(0);

    this.add.text(1550, 320, "← Explora", {
      fontSize: "22px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(8);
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
