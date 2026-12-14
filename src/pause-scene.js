import { Settings, SaveGame, applyAudio } from "./settings.js";
import { neonButton, neonPanel, neonText, volumeRow } from "./ui-theme.js";

export class PauseScene extends Phaser.Scene {
  constructor() {
    super("PauseScene");
  }

  init(data) {
    this.fromKey = data.from;
    this.mode = "main";
  }

  create() {
    this.objs = [];

    this.add.rectangle(400, 225, 800, 450, 0x000000, 0.72).setInteractive();

    this.input.keyboard.on("keydown-ESC", () => {
      if (this.mode === "main") {
        this.resumeGame();
      } else {
        this.showMain();
      }
    });

    this.showMain();
  }

  keep(list) {
    if (Array.isArray(list)) {
      this.objs.push(...list);
    } else {
      this.objs.push(list);
    }
  }

  clear() {
    for (const obj of this.objs) obj.destroy();
    this.objs = [];
  }

  showMain() {
    this.clear();
    this.mode = "main";

    this.keep(neonPanel(this, 400, 235, 360, 330));
    this.keep(neonText(this, 400, 100, "PAUSA", 28));

    const items = [
      ["REANUDAR", () => this.resumeGame()],
      ["CONTROLES", () => this.openEditor()],
      ["SONIDO", () => this.showSound()],
      ["GUARDAR", () => this.saveGame()],
      ["SALIR AL MENÚ", () => this.showExit()]
    ];

    items.forEach(([label, callback], i) => {
      this.keep(neonButton(this, 400, 152 + i * 52, 280, 38, label, callback));
    });
  }

  showSound() {
    this.clear();
    this.mode = "sound";

    this.keep(neonPanel(this, 400, 235, 540, 250));
    this.keep(neonText(this, 400, 140, "SONIDO", 26));

    const settings = Settings.get();

    this.keep(volumeRow(
      this,
      400,
      190,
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
      238,
      "EFECTOS",
      () => settings.sfx,
      value => {
        settings.sfx = value;
        Settings.save();
      }
    ));

    this.keep(neonButton(this, 400, 305, 200, 36, "VOLVER", () => this.showMain()));
  }

  showExit() {
    this.clear();
    this.mode = "exit";

    this.keep(neonPanel(this, 400, 235, 440, 270));
    this.keep(neonText(this, 400, 135, "¿SALIR AL MENÚ?", 24));

    this.keep(neonButton(this, 400, 190, 320, 38, "GUARDAR Y SALIR", () => this.exitToMenu(true)));
    this.keep(neonButton(this, 400, 240, 320, 38, "SALIR SIN GUARDAR", () => this.exitToMenu(false)));
    this.keep(neonButton(this, 400, 290, 320, 38, "CANCELAR", () => this.showMain()));
  }

  saveGame() {
    const game = this.scene.get(this.fromKey);

    if (game && game.getSaveData) {
      SaveGame.write(game.getSaveData());
      this.toast("PROGRESO GUARDADO");
    }
  }

  toast(message) {
    const text = neonText(this, 400, 45, message, 18);

    text.setBackgroundColor("#0b0b14");
    text.setPadding(10);

    this.time.delayedCall(1600, () => text.destroy());
  }

  openEditor() {
    this.scene.launch("ControlsEditorScene", { from: "PauseScene" });
    this.scene.pause();
  }

  exitToMenu(save) {
    const game = this.scene.get(this.fromKey);

    if (save && game && game.getSaveData) {
      SaveGame.write(game.getSaveData());
    }

    this.scene.stop(this.fromKey);
    this.scene.start("MenuScene");
  }

  resumeGame() {
    this.scene.resume(this.fromKey);
    this.scene.stop();
  }
      }
