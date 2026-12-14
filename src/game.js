export class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#090912");

    this.add.text(400, 70, "THEMEX", {
      fontSize: "38px",
      color: "#ffffff"
    }).setOrigin(0.5);

    this.createButton(400, 145, "JUGAR", () => {
      this.scene.start("LoadingScene", { next: "DesertScene" });
    });

    this.createButton(400, 215, "CONTROLES", () => {
      this.showControls();
    });

    this.createButton(400, 285, "CRÉDITOS", () => {
      this.showCredits();
    });

    this.createButton(400, 355, "OPCIONES", () => {
      this.showOptions();
    });

    this.createButton(400, 425, "SELECCIÓN DE BIOMAS", () => {
      this.showBiomes();
    });

    this.input.keyboard.on("keydown-ESC", () => {
      this.showExitConfirmation();
    });
  }

  createButton(x, y, label, callback) {
    const button = this.add.rectangle(
      x,
      y,
      300,
      52,
      0xb77935
    ).setInteractive({ useHandCursor: true });

    const text = this.add.text(x, y, label, {
      fontSize: "21px",
      color: "#ffffff"
    }).setOrigin(0.5);

    button.on("pointerover", () => {
      button.setFillStyle(0xd3954a);
    });

    button.on("pointerout", () => {
      button.setFillStyle(0xb77935);
    });

    button.on("pointerdown", callback);

    return { button, text };
  }

  clearPanel() {
    if (this.panelObjects) {
      for (const object of this.panelObjects) {
        object.destroy();
      }
    }

    this.panelObjects = [];
  }

  showControls() {
    this.clearPanel();

    const panel = this.add.rectangle(
      400,
      225,
      520,
      260,
      0x171728,
      0.96
    ).setStrokeStyle(3, 0xffffff);

    const title = this.add.text(400, 125, "CONTROLES", {
      fontSize: "30px",
      color: "#ffffff"
    }).setOrigin(0.5);

    const text = this.add.text(
      400,
      230,
      "← / →  Movimiento\n↑ / ESPACIO  Saltar\nH  Capucha\nM  Máscara\nESC  Volver al menú",
      {
        fontSize: "18px",
        align: "center",
        color: "#ffffff",
        lineSpacing: 6
      }
    ).setOrigin(0.5);

    const close = this.createButton(400, 355, "CERRAR", () => {
      this.clearPanel();
    });

    this.panelObjects = [
      panel,
      title,
      text,
      close.button,
      close.text
    ];
  }

  showCredits() {
    this.clearPanel();

    const panel = this.add.rectangle(
      400,
      225,
      520,
      260,
      0x171728,
      0.96
    ).setStrokeStyle(3, 0xffffff);

    const title = this.add.text(400, 125, "CRÉDITOS", {
      fontSize: "30px",
      color: "#ffffff"
    }).setOrigin(0.5);

    const text = this.add.text(
      400,
      220,
      "redlok\nStar\n._.\nwates",
      {
        fontSize: "22px",
        align: "center",
        color: "#ffffff",
        lineSpacing: 12
      }
    ).setOrigin(0.5);

    const close = this.createButton(400, 355, "CERRAR", () => {
      this.clearPanel();
    });

    this.panelObjects = [
      panel,
      title,
      text,
      close.button,
      close.text
    ];
  }

  showOptions() {
    this.clearPanel();

    const panel = this.add.rectangle(
      400,
      225,
      520,
      300,
      0x171728,
      0.96
    ).setStrokeStyle(3, 0xffffff);

    const title = this.add.text(400, 115, "OPCIONES", {
      fontSize: "30px",
      color: "#ffffff"
    }).setOrigin(0.5);

    const savedVolume = localStorage.getItem("gameVolume");

    this.volume = savedVolume === null
      ? 1
      : Number(savedVolume);

    const volumeText = this.add.text(
      400,
      165,
      `VOLUMEN: ${Math.round(this.volume * 100)}%`,
      {
        fontSize: "20px",
        color: "#ffffff"
      }
    ).setOrigin(0.5);

    const minus = this.createButton(260, 225, "-", () => {
      this.volume = Math.max(0, this.volume - 0.1);
      this.saveOptions(volumeText);
    });

    const plus = this.createButton(540, 225, "+", () => {
      this.volume = Math.min(1, this.volume + 0.1);
      this.saveOptions(volumeText);
    });

    const fullscreen = this.createButton(
      400,
      285,
      "PANTALLA COMPLETA",
      () => {
        if (this.scale.isFullscreen) {
          this.scale.stopFullscreen();
        } else {
          this.scale.startFullscreen();
        }
      }
    );

    const save = this.createButton(400, 345, "GUARDAR PROGRESO", () => {
      localStorage.setItem("gameVolume", String(this.volume));
      localStorage.setItem("gameProgress", "desierto");

      this.showTemporaryMessage("PROGRESO GUARDADO");
    });

    const close = this.createButton(400, 400, "CERRAR", () => {
      this.clearPanel();
    });

    this.panelObjects = [
      panel,
      title,
      volumeText,
      minus.button,
      minus.text,
      plus.button,
      plus.text,
      fullscreen.button,
      fullscreen.text,
      save.button,
      save.text,
      close.button,
      close.text
    ];
  }

  saveOptions(volumeText) {
    volumeText.setText(`VOLUMEN: ${Math.round(this.volume * 100)}%`);
    localStorage.setItem("gameVolume", String(this.volume));

    this.sound.volume = this.volume;
  }

  showBiomes() {
    this.clearPanel();

    const panel = this.add.rectangle(
      400,
      225,
      520,
      300,
      0x171728,
      0.96
    ).setStrokeStyle(3, 0xffffff);

    panel.setInteractive();

    const title = this.add.text(400, 110, "SELECCIÓN DE BIOMAS", {
      fontSize: "28px",
      color: "#ffffff"
    }).setOrigin(0.5);

    const desert = this.createButton(400, 170, "DESIERTO", () => {
      this.clearPanel();
      this.scene.start("LoadingScene", { next: "DesertScene" });
    });

    const grand = this.createButton(400, 230, "DESIERTO GRANDE", () => {
      this.clearPanel();
      this.scene.start("LoadingScene", { next: "DesertGrandScene" });
    });

    const locked = this.add.text(
      400,
      285,
      "BOSQUE — Próximamente",
      {
        fontSize: "19px",
        color: "#aaaaaa"
      }
    ).setOrigin(0.5);

    const close = this.createButton(400, 340, "CERRAR", () => {
      this.clearPanel();
    });

    this.panelObjects = [
      panel,
      title,
      desert.button,
      desert.text,
      grand.button,
      grand.text,
      locked,
      close.button,
      close.text
    ];
  }

  showTemporaryMessage(message) {
    const notification = this.add.text(400, 65, message, {
      fontSize: "20px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setOrigin(0.5).setPadding(10);

    this.time.delayedCall(1800, () => {
      notification.destroy();
    });
  }

  showExitConfirmation() {
    this.clearPanel();

    const panel = this.add.rectangle(
      400,
      225,
      520,
      220,
      0x171728,
      0.96
    ).setStrokeStyle(3, 0xffffff);

    const title = this.add.text(400, 150, "¿SALIR DEL JUEGO?", {
      fontSize: "28px",
      color: "#ffffff"
    }).setOrigin(0.5);

    const yes = this.createButton(280, 250, "SALIR", () => {
      window.close();
    });

    const no = this.createButton(520, 250, "CANCELAR", () => {
      this.clearPanel();
    });

    this.panelObjects = [
      panel,
      title,
      yes.button,
      yes.text,
      no.button,
      no.text
    ];
  }
}

export class LoadingScene extends Phaser.Scene {
  constructor() {
    super("LoadingScene");
  }

  init(data) {
    this.nextScene = (data && data.next) || "DesertScene";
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
      195,
      260,
      0,
      30,
      0xffffff
    ).setOrigin(0, 0.5);

    this.tweens.add({
      targets: bar,
      width: 410,
      duration: 3000,
      ease: "Linear",
      onComplete: () => {
        this.scene.start(this.nextScene);
      }
    });
  }
      }
