export const RED = 0xff1744;
export const RED_CSS = "#ff1744";
export const GREEN = 0x39ff14;
export const GREEN_CSS = "#39ff14";
export const WHITE = 0xffffff;
export const DARK = 0x0b0b14;
export const FONT = "'Courier New', monospace";

export const CONTROL_KINDS = ["left", "right", "up", "down", "hood", "mask"];

const BASE_SIZES = {
  left: [76, 76],
  right: [76, 76],
  up: [76, 76],
  down: [76, 76],
  hood: [56, 56],
  mask: [56, 56],
  pause: [64, 40]
};

export function controlSize(kind, scale = 1) {
  const [w, h] = BASE_SIZES[kind];
  const s = kind === "pause" ? 1 : scale;
  return { w: Math.round(w * s), h: Math.round(h * s) };
}

export function chamfer(w, h, c) {
  const hw = w / 2;
  const hh = h / 2;

  return [
    { x: -hw + c, y: -hh },
    { x: hw - c, y: -hh },
    { x: hw, y: -hh + c },
    { x: hw, y: hh - c },
    { x: hw - c, y: hh },
    { x: -hw + c, y: hh },
    { x: -hw, y: hh - c },
    { x: -hw, y: -hh + c }
  ];
}

// Dibuja una forma con esquinas cortadas, borde rojo y brillo neón
export function drawNeon(g, w, h, opts = {}) {
  const cut = opts.cut === undefined ? 10 : opts.cut;
  const fill = opts.fill === undefined ? 0x12060c : opts.fill;
  const fillAlpha = opts.fillAlpha === undefined ? 0.88 : opts.fillAlpha;
  const glow = opts.glow === undefined ? 1 : opts.glow;
  const pts = chamfer(w, h, cut);

  g.clear();

  g.fillStyle(fill, fillAlpha);
  g.fillPoints(pts, true);

  if (opts.active) {
    g.fillStyle(RED, 0.32);
    g.fillPoints(pts, true);
  }

  const halos = [[10, 0.07], [6, 0.13], [3, 0.25]];

  for (const [width, alpha] of halos) {
    g.lineStyle(width, RED, Math.min(1, alpha * glow));
    g.strokePoints(pts, true);
  }

  g.lineStyle(2, RED, 1);
  g.strokePoints(pts, true);
}

// Iconos blancos
export function drawIcon(g, kind, s) {
  g.fillStyle(WHITE, 1);

  const tri = (a, b, c, d, e, f) =>
    g.fillTriangle(a * s, b * s, c * s, d * s, e * s, f * s);

  if (kind === "left") {
    tri(8, -12, -10, 0, 8, 12);
  } else if (kind === "right") {
    tri(-8, -12, 10, 0, -8, 12);
  } else if (kind === "up") {
    tri(-12, 8, 0, -10, 12, 8);
  } else if (kind === "down") {
    tri(-12, -8, 0, 10, 12, -8);
  } else if (kind === "pause") {
    g.fillRect(-9 * s, -10 * s, 6 * s, 20 * s);
    g.fillRect(3 * s, -10 * s, 6 * s, 20 * s);
  } else if (kind === "hood") {
    const pts = [];

    for (let i = 0; i <= 12; i++) {
      const a = Math.PI + (Math.PI * i) / 12;
      pts.push({ x: Math.cos(a) * 13 * s, y: Math.sin(a) * 13 * s + 4 * s });
    }

    pts.push({ x: 13 * s, y: 12 * s }, { x: -13 * s, y: 12 * s });
    g.fillPoints(pts, true);

    g.fillStyle(DARK, 1);
    g.fillEllipse(3 * s, 6 * s, 12 * s, 12 * s);
  } else if (kind === "mask") {
    g.fillPoints([
      { x: -12 * s, y: -7 * s },
      { x: 12 * s, y: -7 * s },
      { x: 10 * s, y: 4 * s },
      { x: 4 * s, y: 10 * s },
      { x: -4 * s, y: 10 * s },
      { x: -10 * s, y: 4 * s }
    ], true);

    g.fillStyle(DARK, 1);
    g.fillRect(-8 * s, -3 * s, 5 * s, 3 * s);
    g.fillRect(3 * s, -3 * s, 5 * s, 3 * s);
  }
}

export function drawControl(g, kind, w, h, pressed = false, active = false) {
  drawNeon(g, w, h, {
    cut: Math.round(Math.min(w, h) * 0.2),
    active: pressed || active,
    glow: pressed ? 2.2 : 1
  });

  drawIcon(g, kind, Math.min(w, h) / 60);
}

export function neonText(scene, x, y, str, size = 18, opts = {}) {
  const text = scene.add.text(x, y, str, {
    fontFamily: FONT,
    fontSize: `${size}px`,
    color: GREEN_CSS,
    fontStyle: "bold",
    align: opts.align || "center",
    lineSpacing: opts.lineSpacing || 0
  });

  text.setOrigin(
    opts.originX === undefined ? 0.5 : opts.originX,
    opts.originY === undefined ? 0.5 : opts.originY
  );

  text.setShadow(0, 0, GREEN_CSS, 6, true, true);

  return text;
}

export function neonButton(scene, x, y, w, h, label, callback, opts = {}) {
  const container = scene.add.container(x, y);
  const g = scene.add.graphics();

  const text = scene.add.text(0, 0, label, {
    fontFamily: FONT,
    fontSize: opts.fontSize || "18px",
    color: GREEN_CSS,
    fontStyle: "bold"
  }).setOrigin(0.5);

  text.setShadow(0, 0, GREEN_CSS, 6, true, true);

  container.add([g, text]);
  container.setSize(w, h);
  container.setInteractive({ useHandCursor: true });

  container.activeState = false;

  const draw = hover => {
    drawNeon(g, w, h, {
      cut: opts.cut === undefined ? 10 : opts.cut,
      active: container.activeState,
      glow: hover ? 2.2 : 1,
      fillAlpha: hover ? 0.96 : 0.88
    });
  };

  draw(false);

  container.on("pointerover", () => draw(true));
  container.on("pointerout", () => draw(false));
  container.on("pointerdown", () => callback());

  container.setLabel = value => text.setText(value);
  container.setActiveState = value => {
    container.activeState = value;
    draw(false);
  };

  return container;
}

// Panel con fondo oscuro. La zona invisible bloquea los clics hacia lo que hay debajo
export function neonPanel(scene, x, y, w, h) {
  const zone = scene.add.zone(x, y, w, h).setInteractive();
  const g = scene.add.graphics();

  drawNeon(g, w, h, { cut: 16, fillAlpha: 0.95, glow: 1.4 });
  g.setPosition(x, y);

  return [zone, g];
}

export function neonBackdrop(scene) {
  const g = scene.add.graphics();

  g.fillStyle(0x07070f, 1);
  g.fillRect(0, 0, 800, 450);

  g.lineStyle(1, RED, 0.1);
  for (let x = 0; x <= 800; x += 40) g.lineBetween(x, 0, x, 450);
  for (let y = 0; y <= 450; y += 40) g.lineBetween(0, y, 800, y);

  g.lineStyle(1, 0x000000, 0.2);
  for (let y = 0; y <= 450; y += 3) g.lineBetween(0, y, 800, y);

  return g;
}

export function volumeRow(scene, x, y, label, getValue, setValue) {
  const objs = [];

  objs.push(neonText(scene, x - 230, y, label, 15, { originX: 0 }));

  const percent = neonText(scene, x + 200, y, "", 15);

  const barBg = scene.add.rectangle(x + 22, y, 100, 12, 0x2a0610)
    .setOrigin(0, 0.5)
    .setStrokeStyle(1, RED, 0.8);

  const barFill = scene.add.rectangle(x + 22, y, 100, 12, RED)
    .setOrigin(0, 0.5);

  const refresh = () => {
    const value = getValue();
    barFill.width = 100 * value;
    percent.setText(`${Math.round(value * 100)}%`);
  };

  const change = delta => {
    const next = Math.round((getValue() + delta) * 10) / 10;
    setValue(Math.min(1, Math.max(0, next)));
    refresh();
  };

  const minus = neonButton(scene, x, y, 34, 28, "-", () => change(-0.1), {
    cut: 6
  });

  const plus = neonButton(scene, x + 144, y, 34, 28, "+", () => change(0.1), {
    cut: 6
  });

  refresh();

  objs.push(percent, barBg, barFill, minus, plus);

  return objs;
                }
