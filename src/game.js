export class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#090912");

    this.add.text(400, 140, "SELECCIONAR BIOMA", {
      fontSize: "34px",
      color: "#ffffff"
    }).setOrigin(0.5);

    const button = this.add.rectangle(
      400,
      250,
      260,
      90,
      0xb77935
    ).setInteractive({ useHandCursor: true });

    this.add.text(400, 250, "DESIERTO", {
      fontSize: "25px",
      color: "#ffffff"
    }).setOrigin(0.5);

    button.on("pointerdown", () => {
      this.scene.start("LoadingScene");
    });
  }
}

export class LoadingScene extends Phaser.Scene {
  constructor() {
    super("LoadingScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#000000");

    this.add.text(400, 130, "CARGANDO MAPA", {
      fontSize: "30px",
      color: "#ffffff"
    }).setOrigin(0.5);

    this.add.rectangle(
      400,
      260,
      420,
      36,
      0x000000
    ).setStrokeStyle(3, 0xffffff);

    const bar = this.add.rectangle(
      190,
      260,
      0,
      30,
      0xffffff
    );

    this.tweens.add({
      targets: bar,
      width: 410,
      duration: 3000,
      ease: "Linear",
      onComplete: () => {
        this.scene.start("DesertScene");
      }
    });
  }
}
