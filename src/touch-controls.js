import { Settings } from "./settings.js";
import { CONTROL_KINDS, controlSize, drawControl } from "./ui-theme.js";

export class TouchControls {
  constructor(scene) {
    this.scene = scene;

    this.moveLeft = false;
    this.moveRight = false;
    this.moveUp = false;
    this.moveDown = false;
    this.hoodRequested = false;
    this.maskRequested = false;

    this.toggles = { hood: false, mask: false };
    this.pressed = {};
    this.nodes = {};

    scene.input.addPointer(3);

    this.build();
  }

  build() {
    const cfg = Settings.get().controls;

    for (const kind of CONTROL_KINDS) {
      this.nodes[kind] = this.createButton(kind, cfg);
    }

    this.nodes.pause = this.createPauseButton();
  }

  createButton(kind, cfg) {
    const { w, h } = controlSize(kind, cfg.scale);
    const pos = cfg.layout[kind];

    const container = this.scene.add.container(pos.x, pos.y);
    const gfx = this.scene.add.graphics();

    container.add(gfx);
    container.setScrollFactor(0);
    container.setDepth(20000);
    container.setAlpha(cfg.opacity);

    // Zona de toque un poco más grande que el dibujo
    container.setSize(w + 16, h + 16);
    container.setInteractive();

    const node = { container, gfx, w, h };

    const press = () => this.setPressed(kind, true);
    const release = () => this.setPressed(kind, false);

    container.on("pointerdown", press);
    container.on("pointerover", pointer => {
      if (pointer.isDown) press();
    });
    container.on("pointerup", release);
    container.on("pointerout", release);

    this.draw(kind, node);

    return node;
  }

  createPauseButton() {
    const { w, h } = controlSize("pause");

    const container = this.scene.add.container(400, 28);
    const gfx = this.scene.add.graphics();

    container.add(gfx);
    container.setScrollFactor(0);
    container.setDepth(20000);
    container.setAlpha(0.95);

    container.setSize(w + 24, h + 16);
    container.setInteractive({ useHandCursor: true });

    drawControl(gfx, "pause", w, h, false, false);

    container.on("pointerdown", () => {
      if (this.scene.openPause) this.scene.openPause();
    });

    return { container, gfx, w, h };
  }

  draw(kind, node) {
    drawControl(
      node.gfx,
      kind,
      node.w,
      node.h,
      !!this.pressed[kind],
      !!this.toggles[kind]
    );
  }

  setPressed(kind, down) {
    if (!!this.pressed[kind] === down) return;

    this.pressed[kind] = down;

    if (kind === "left") {
      this.moveLeft = down;
    } else if (kind === "right") {
      this.moveRight = down;
    } else if (kind === "up") {
      this.moveUp = down;
    } else if (kind === "down") {
      this.moveDown = down;
    } else if (down && kind === "hood") {
      this.hoodRequested = true;
    } else if (down && kind === "mask") {
      this.maskRequested = true;
    }

    this.draw(kind, this.nodes[kind]);
  }

  setToggles(hood, mask) {
    if (this.toggles.hood === hood && this.toggles.mask === mask) return;

    this.toggles.hood = hood;
    this.toggles.mask = mask;

    this.draw("hood", this.nodes.hood);
    this.draw("mask", this.nodes.mask);
  }

  reset() {
    this.moveLeft = false;
    this.moveRight = false;
    this.moveUp = false;
    this.moveDown = false;
    this.hoodRequested = false;
    this.maskRequested = false;
    this.pressed = {};

    for (const kind of CONTROL_KINDS) {
      if (this.nodes[kind]) this.draw(kind, this.nodes[kind]);
    }
  }

  // Vuelve a crear los botones con la configuración guardada
  rebuild() {
    for (const key of Object.keys(this.nodes)) {
      this.nodes[key].container.destroy();
    }

    this.nodes = {};
    this.pressed = {};
    this.moveLeft = false;
    this.moveRight = false;
    this.moveUp = false;
    this.moveDown = false;

    this.build();
  }

  consumeHood() {
    const value = this.hoodRequested;
    this.hoodRequested = false;
    return value;
  }

  consumeMask() {
    const value = this.maskRequested;
    this.maskRequested = false;
    return value;
  }
}
