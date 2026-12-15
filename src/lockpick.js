// Minijuego de ganzúa: toca o pulsa ESPACIO cuando el marcador pase por la zona verde.
import { neonText } from "./ui-theme.js";
import { LockModel } from "./lock-model.js";

const BAR = { x: 150, y: 250, w: 500, h: 34 };

export class LockpickScene extends Phaser.Scene {
  constructor() {
    super("LockpickScene");
  }

  init(data) {
    this.info = data;
  }

  create() {
    this.model = new LockModel(this.info.level, this.info.seed);
    this.closing = false;
    this.readyAt = performance.now() + 350;

    this.add.rectangle(400, 225, 800, 450, 0x000000, 0.85);
    this.add.rectangle(400, 225, 620, 270, 0x10141a, 1).setStrokeStyle(3, 0x30e0ff);

    neonText(this, 400, 120, "FORZANDO CERRADURA", 20);
    this.strikesText = neonText(this, 400, 195, "", 12);
    this.status = neonText(this, 400, 295, "", 15);
    neonText(this, 400, 335, "TOCA LA PANTALLA O PULSA ESPACIO EN LA ZONA VERDE", 10);

    const n = this.model.pins;
    this.pinDots = [];

    for (let i = 0; i < n; i++) {
      const x = 400 + (i - (n - 1) / 2) * 40;
      this.pinDots.push(this.add.circle(x, 160, 10, 0x4a4f57).setStrokeStyle(2, 0xffffff));
    }

    this.add.rectangle(BAR.x + BAR.w / 2, BAR.y, BAR.w, BAR.h, 0x23272e)
      .setStrokeStyle(2, 0x8a949c);

    this.zoneRect = this.add.rectangle(0, BAR.y, 10, BAR.h, 0x39ff14, 0.55);
    this.cursor = this.add.rectangle(BAR.x, BAR.y, 6, BAR.h + 16, 0xffffff);

    this.input.keyboard.on("keydown-SPACE", () => this.tryPress());
    this.input.keyboard.on("keydown-ENTER", () => this.tryPress());
    this.input.keyboard.on("keydown-ESC", () => this.finish(false));
    this.input.on("pointerdown", () => this.tryPress());

    this.refresh();
  }

  refresh() {
    const m = this.model;

    this.pinDots.forEach((d, i) => d.setFillStyle(i < m.index ? 0x39ff14 : 0x4a4f57));
    this.strikesText.setText(`FALLOS ${m.strikes}/${m.maxStrikes}`);

    if (m.done) {
      this.zoneRect.setVisible(false);
      return;
    }

    const w = m.zoneW * BAR.w;
    this.zoneRect.setSize(w, BAR.h);
    this.zoneRect.setPosition(BAR.x + m.zone * BAR.w, BAR.y);
  }

  tryPress() {
    if (this.closing || performance.now() < this.readyAt) return;

    const res = this.model.press();

    if (!res) return;

    this.refresh();

    if (res === "set") {
      this.status.setText("PIN COLOCADO");
    } else if (res === "miss") {
      this.status.setText("FALLASTE");
      this.cameras.main.flash(140, 255, 60, 60);
    } else if (res === "open") {
      this.status.setText("¡ABIERTA!");
      this.time.delayedCall(700, () => this.finish(true));
    } else if (res === "break") {
      this.status.setText("SE ROMPIÓ LA GANZÚA");
      this.cameras.main.flash(200, 255, 60, 60);
      this.time.delayedCall(900, () => this.finish(false));
    }
  }

  update(time, delta) {
    if (this.closing) return;

    this.model.update(delta / 1000);
    this.cursor.setX(BAR.x + this.model.pos * BAR.w);
  }

  finish(ok) {
    if (this.closing) return;

    this.closing = true;

    const parent = this.scene.get(this.info.from);

    parent.events.emit("lockpick-result", { ok, id: this.info.id });
    this.scene.resume(this.info.from);
    this.scene.stop();
  }
      }
