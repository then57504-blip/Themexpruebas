import { Settings } from "./settings.js";
import {
  CONTROL_KINDS,
  controlSize,
  drawControl,
  neonButton,
  neonPanel,
  neonText
} from "./ui-theme.js";

const PANEL = { x: 250, y: 120, w: 300, h: 230 };
const PAUSE_RECT = { x: 368, y: 8, w: 64, h: 40 };

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export class ControlsEditorScene extends Phaser.Scene {
  constructor() {
    super("ControlsEditorScene");
  }

  init(data) {
    this.fromKey = data.from;
  }

  create() {
    this.working = JSON.parse(JSON.stringify(Settings.get().controls));
    this.editables = {};

    this.add.rectangle(400, 225, 800, 450, 0x000000, 0.65).setInteractive();

    const pausePreview = this.add.graphics();
    drawControl(pausePreview, "pause", 64, 40, false, false);
    pausePreview.setPosition(400, 28);
    pausePreview.setAlpha(0.5);

    this.buildEditables();
    this.buildPanel();

    this.input.keyboard.on("keydown-ESC", () => this.close(false));
  }

  rectOf(kind, x, y) {
    const { w, h } = controlSize(kind, this.working.scale);
    return { x: x - w / 2, y: y - h / 2, w, h };
  }

  buildEditables() {
    for (const kind of CONTROL_KINDS) {
      if (this.editables[kind]) this.editables[kind].destroy();
      this.editables[kind] = this.createEditable(kind);
    }
  }

  createEditable(kind) {
    const { w, h } = controlSize(kind, this.working.scale);
    const pos = this.working.layout[kind];

    const container = this.add.container(pos.x, pos.y);
    const gfx = this.add.graphics();

    drawControl(gfx, kind, w, h, false, false);

    container.add(gfx);
    container.setAlpha(this.working.opacity);
    container.setSize(w + 16, h + 16);
    container.setInteractive();

    this.input.setDraggable(container);

    let startX = pos.x;
    let startY = pos.y;

    container.on("dragstart", () => {
      startX = container.x;
      startY = container.y;
    });

    container.on("drag", (pointer, dragX, dragY) => {
      container.x = Phaser.Math.Clamp(dragX, w / 2 + 6, 800 - w / 2 - 6);
      container.y = Phaser.Math.Clamp(dragY, h / 2 + 6, 450 - h / 2 - 6);
    });

    container.on("dragend", () => {
      const mine = this.rectOf(kind, container.x, container.y);

      let blocked = overlaps(mine, PAUSE_RECT) || overlaps(mine, PANEL);

      for (const other of CONTROL_KINDS) {
        if (other === kind) continue;

        const o = this.editables[other];
        if (o && overlaps(mine, this.rectOf(other, o.x, o.y))) blocked = true;
      }

      if (blocked) {
        container.setPosition(startX, startY);
      }

      this.working.layout[kind] = {
        x: Math.round(container.x),
        y: Math.round(container.y)
      };
    });

    return container;
  }

  buildPanel() {
    neonPanel(this, 400, 235, PANEL.w, PANEL.h);

    neonText(this, 400, 140, "EDITAR CONTROLES", 16);
    neonText(this, 400, 160, "ARRASTRA LOS BOTONES", 12);

    this.sizeText = this.stepper(190, "TAMAÑO", () => {
      this.working.scale = this.step(this.working.scale, -0.05, 0.75, 1.5);
      this.afterScale();
    }, () => {
      this.working.scale = this.step(this.working.scale, 0.05, 0.75, 1.5);
      this.afterScale();
    });

    this.opacityText = this.stepper(225, "OPACIDAD", () => {
      this.working.opacity = this.step(this.working.opacity, -0.05, 0.3, 1);
      this.afterOpacity();
    }, () => {
      this.working.opacity = this.step(this.working.opacity, 0.05, 0.3, 1);
      this.afterOpacity();
    });

    neonButton(this, 335, 268, 128, 30, "ZURDO", () => this.mirror(), {
      fontSize: "14px",
      cut: 6
    });

    neonButton(this, 465, 268, 128, 30, "RESTABLECER", () => this.reset(), {
      fontSize: "12px",
      cut: 6
    });

    neonButton(this, 335, 312, 128, 30, "GUARDAR", () => this.close(true), {
      fontSize: "14px",
      cut: 6
    });

    neonButton(this, 465, 312, 128, 30, "CANCELAR", () => this.close(false), {
      fontSize: "14px",
      cut: 6
    });

    this.afterScale();
    this.afterOpacity();
  }

  stepper(y, label, onMinus, onPlus) {
    neonText(this, 262, y, label, 13, { originX: 0 });

    neonButton(this, 385, y, 30, 26, "-", onMinus, { cut: 5 });
    neonButton(this, 475, y, 30, 26, "+", onPlus, { cut: 5 });

    return neonText(this, 430, y, "", 14);
  }

  step(value, delta, min, max) {
    const next = Math.round((value + delta) * 100) / 100;
    return Math.min(max, Math.max(min, next));
  }

  afterScale() {
    this.sizeText.setText(`${Math.round(this.working.scale * 100)}%`);
    this.buildEditables();
  }

  afterOpacity() {
    this.opacityText.setText(`${Math.round(this.working.opacity * 100)}%`);

    for (const kind of CONTROL_KINDS) {
      if (this.editables[kind]) this.editables[kind].setAlpha(this.working.opacity);
    }
  }

  // Intercambia los lados: cruceta a la derecha y botones a la izquierda, y al revés
  mirror() {
    const L = this.working.layout;
    const m = key => ({ x: 800 - L[key].x, y: L[key].y });

    this.working.layout = {
      left: m("right"),
      right: m("left"),
      up: m("up"),
      down: m("down"),
      hood: m("mask"),
      mask: m("hood")
    };

    this.buildEditables();
  }

  reset() {
    const defaults = Settings.defaultControls();

    this.working = defaults;
    this.afterScale();
    this.afterOpacity();
  }

  close(save) {
    if (save) {
      Settings.get().controls = this.working;
      Settings.save();
    }

    this.scene.resume(this.fromKey);
    this.scene.stop();
  }
                                 }
