export class TouchControls {
  constructor(scene) {
    this.scene = scene;
    this.moveLeft = false;
    this.moveRight = false;
    this.jumpRequested = false;

    this.leftButton = this.createButton(
      42,
      390,
      "◀",
      () => this.moveLeft = true,
      () => this.moveLeft = false
    );

    this.rightButton = this.createButton(
      112,
      390,
      "▶",
      () => this.moveRight = true,
      () => this.moveRight = false
    );

    this.jumpButton = this.createButton(
      748,
      390,
      "↑",
      () => this.jumpRequested = true,
      () => {}
    );
  }

  createButton(x, y, label, onDown, onUp) {
    const button = this.scene.add.circle(x, y, 29, 0x000000, 0.45);
    button.setStrokeStyle(2, 0xffffff, 0.8);
    button.setInteractive();
    button.setScrollFactor(0);

    const text = this.scene.add.text(x, y, label, {
      fontSize: "26px",
      color: "#ffffff"
    }).setOrigin(0.5);

    text.setScrollFactor(0);

    button.on("pointerdown", onDown);
    button.on("pointerup", onUp);
    button.on("pointerout", onUp);

    return button;
  }

  consumeJump() {
    const result = this.jumpRequested;
    this.jumpRequested = false;
    return result;
  }
}
