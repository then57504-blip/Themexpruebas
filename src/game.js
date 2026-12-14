import { Settings, SaveGame, applyAudio } from "./settings.js";
import {
  RED,
  drawNeon,
  neonBackdrop,
  neonButton,
  neonPanel,
  neonText,
  volumeRow
} from "./ui-theme.js";

export class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    this.panelObjects = [];

    applyAudio(this);
    neonBackdrop(this);

    const title = neonText(this, 400, 50, "THEMEX", 46);
    title.setShadow(0, 0, "#ff1744", 14, true, true);

    const line = this.add.graphics();
    line.lineStyle(8, RED, 0.15);
    line.lineBetween(250, 80, 550, 80);
    line.lineStyle(3, RED, 1);
    line.lineBetween(250, 80, 550, 80);

    neonText(this, 400, 97, "AVENTURA DE LOS TRES BIOMAS", 12);

    this.buildMainButtons();

    this.input.keyboard.on("keydown-ESC", () => {
      this.clearPanel();
    });
  }

  keep(list) {
    if (Array.isArray(list)) {
      this.panelObjects.push(...list);
    } else {
      this.panelObjects.push(list);
    }
  }

  clearPanel() {
    for (const object of this.panelObjects) {
      object.destroy();
    }

    this.panelObjects = [];
  }

  buildMainButtons() {
    const items = [];

    if (SaveGame.exists()) {
      items.push(["CONTINUAR", () => this.continueGame()]);
    }

    items.push(
      ["JUGAR", () => this.scene.start("LoadingScene", { next: "DesertScene" })],
      ["CONTROLES", () => this.showControls()],
      ["CRÉDITOS", () => this.showCredits()],
      ["OPCIONES", () => this.showOptions()],
      ["SELECCIÓN DE BIOMAS", () => this.showBiomes()]
    );

    items.forEach(([label, callback], i) => {
      neonButton(this, 400, 140 + i * 52, 320, 38, label, callback);
    });
  }

  continueGame() {
    const save = SaveGame.read();

    this.scene.start("LoadingScene", {
      next: save && save.map ? save.map : "DesertScene",
      load: true
    });
  }

  showControls() {
    this.clearPanel();

    this.keep(neonPanel(this, 400, 235, 560, 310));
    this.keep(neonText(this, 400, 110, "CONTROLES", 28));

    this.keep(neonText(
      this,
      400,
      225,
      "← →   MOVER\n↑ / ESPACIO   SALTAR\nH   CAPUCHA\nM   MÁSCARA\nESC   PAUSA",
      18,
      { lineSpacing: 10 }
    ));

    this.keep(neonButton(this, 400, 345, 200, 36, "CERRAR", () => this.clearPanel()));
  }

  showCredits() {
    this.clearPanel();

    this.keep(neonPanel(this, 400, 235, 560, 310));
    this.keep(neonText(this, 400, 110, "CRÉDITOS", 28));

    this.keep(neonText(this, 400, 225, "redlok\nStar\n._.\nwates", 22, {
      lineSpacing: 12
    }));

    this.keep(neonButton(this, 400, 345, 200, 36, "CERRAR", () => this.clearPanel()));
  }

  showOptions() {
    this.clearPanel();

    this.keep(neonPanel(this, 400, 235, 560, 330));
    this.keep(neonText(this, 400, 100, "OPCIONES", 28));

    const settings = Settings.get();

    this.keep(volumeRow(
      this,
      400,
      150,
      "MÚSICA",
      () => settings.music,
      value => {
        settings.music = value;
        Settings.save();
        applyAudio(this);
      }
    ));

    this.keep(volumeRow(
      this,
      400,
      195,
      "EFECTOS",
      () => settings.sfx,
      value => {
        settings.sfx = value;
        Settings.save();
      }
    ));

    this.keep(neonButton(this, 400, 245, 320, 36, "PANTALLA COMPLETA", () => {
      if (this.scale.isFullscreen) {
        this.scale.stopFullscreen();
      } else {
        this.scale.startFullscreen();
      }
    }));

    this.keep(neonButton(this, 400, 293, 320, 36, "EDITAR CONTROLES", () => {
      this.scene.launch("ControlsEditorScene", { from: "MenuScene" });
      this.scene.pause();
    }));

    this.keep(neonButton(this, 400, 345, 200, 36, "CERRAR", () => this.clearPanel()));
  }

  showBiomes() {
    this.clearPanel();

    this.keep(neonPanel(this, 400, 235, 560, 320));
    this.keep(neonText(this, 400, 105, "SELECCIÓN DE BIOMAS", 26));

    this.keep(neonButton(this, 400, 160, 360, 38, "DESIERTO", () => {
      this.clearPanel();
      this.scene.start("LoadingScene", { next: "DesertScene" });
    }));

    this.keep(neonButton(this, 400, 213, 360, 38, "DESIERTO GRANDE", () => {
      this.clearPanel();
      this.scene.start("LoadingScene", { next: "DesertGrandScene" });
    }));

    const locked = neonText(this, 400, 268, "BOSQUE — PRÓXIMAMENTE", 16);
    locked.setAlpha(0.5);
    this.keep(locked);

    this.keep(neonButton(this, 400, 335, 200, 36, "CERRAR", () => this.clearPanel()));
  }
}

export class LoadingScene extends Phaser.Scene {
  constructor() {
    super("LoadingScene");
  }

  init(data) {
    this.nextScene = (data && data.next) || "DesertScene";
    this.loadSave = !!(data && data.load);
  }

  create() {
    neonBackdrop(this);

    neonText(this, 400, 130, "CARGANDO MAPA", 30);

    const frame = this.add.graphics();
    drawNeon(frame, 424, 36, { cut: 8 });
    frame.setPosition(400, 260);

    const bar = this.add.rectangle(195, 260, 0, 22, RED).setOrigin(0, 0.5);
    const percent = neonText(this, 400, 310, "0%", 16);

    this.tweens.add({
      targets: bar,
      width: 410,
      duration: 3000,
      ease: "Linear",
      onUpdate: tween => {
        percent.setText(`${Math.round(tween.progress * 100)}%`);
      },
      onComplete: () => {
        this.scene.start(this.nextScene, { load: this.loadSave });
      }
    });
  }
}
