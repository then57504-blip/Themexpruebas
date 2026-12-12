export class TouchControls {
  constructor(scene) {
    this.scene = scene;
    this.moveLeft = false;
    this.moveRight = false;
    this.jumpRequested = false;

    const width = scene.scale.width;
    const height = scene.scale.height;

    const y = height - 60;

    this.leftButton = this.createButton(
      42,
      y,
      "◀",
      () => {
        this.moveLeft = true;
      },
      () => {
        this.moveLeft = false;
      }
    );

    this.rightButton = this.createButton(
      112,
      y,
      "▶",
      () => {
        this.moveRight = true;
      },
      () => {
        this.moveRight = false;
      }
    );

    this.jumpButton = this.createButton(
      width - 52,
      y,
      "↑",
      () => {
        this.jumpRequested = true;
      },
      () => {}
    );
  }

  createButton(x, y, label, onDown, onUp) {
    const button = this.scene.add.circle(
      x,
      y,
      29,
      0x000000,
      0.45
    );

    button.setStrokeStyle(2, 0xffffff, 0.8);
    button.setInteractive();
    button.setScrollFactor(0);
    button.setDepth(1000);

    const text = this.scene.add.text(x, y, label, {
      fontSize: "26px",
      color: "#ffffff"
    }).setOrigin(0.5);

    text.setScrollFactor(0);
    text.setDepth(1001);

    button.on("pointerdown", onDown);
    button.on("pointerup", onUp);
    button.on("pointerout", onUp);
    button.on("pointercancel", onUp);

    return button;
  }

  consumeJump() {
    const shouldJump = this.jumpRequested;
    this.jumpRequested = false;
    return shouldJump;
  }
}
