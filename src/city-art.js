// Edificios grandes a escala del personaje y carteles del partido.
// Cambia aquí el nombre que sale debajo de la serpiente alada.
import { makeRng } from "./world-gen.js";

export const PARTY_NAME = "PARTIDO QUETZAL";

function cv(scene, key, w, h, draw) {
  if (scene.textures.exists(key)) return;

  const tex = scene.textures.createCanvas(key, w, h);
  draw(tex.getContext(), w, h);
  tex.refresh();
}

const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };

const P = (c, pts, col) => {
  c.fillStyle = col;
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fill();
};

// Texto que se achica si no cabe
function T(c, txt, x, y, size, col, maxW = 9999, glow = null) {
  c.font = `bold ${size}px Arial, sans-serif`;

  while (c.measureText(txt).width > maxW && size > 8) {
    size -= 2;
    c.font = `bold ${size}px Arial, sans-serif`;
  }

  c.textAlign = "center";
  c.textBaseline = "middle";
  c.shadowColor = glow || "transparent";
  c.shadowBlur = glow ? 14 : 0;
  c.fillStyle = col;
  c.fillText(txt, x, y);
  c.shadowBlur = 0;
}

// Serpiente alada del partido (centrada en cx, cy; s = escala)
export function emblem(c, cx, cy, s, col, col2) {
  c.save();
  c.translate(cx, cy);
  c.scale(s, s);
  c.lineCap = "round";
  c.lineJoin = "round";

  const wing = [[8, -26], [46, -78], [92, -84], [124, -58], [108, -54], [120, -34],
    [100, -32], [108, -12], [86, -14], [88, 6], [56, -4], [30, 8], [8, 6]];

  for (const d of [-1, 1]) {
    c.fillStyle = col2;
    c.beginPath();
    wing.forEach(([x, y], i) => (i ? c.lineTo(d * x, y) : c.moveTo(d * x, y)));
    c.closePath();
    c.fill();
    c.strokeStyle = col;
    c.lineWidth = 3;
    c.stroke();
    c.beginPath();

    for (const [x1, y1, x2, y2] of [[20, -20, 100, -60], [20, -10, 104, -30], [20, 0, 84, -8]]) {
      c.moveTo(d * x1, y1);
      c.lineTo(d * x2, y2);
    }

    c.stroke();
  }

  const body = () => {
    c.beginPath();
    c.moveTo(0, -34);
    c.bezierCurveTo(34, -18, 34, 10, 0, 22);
    c.bezierCurveTo(-34, 34, -30, 62, 6, 70);
    c.bezierCurveTo(22, 73, 34, 66, 38, 56);
  };

  c.strokeStyle = col;
  c.lineWidth = 20;
  body();
  c.stroke();
  c.strokeStyle = col2;
  c.lineWidth = 11;
  body();
  c.stroke();

  c.fillStyle = col;
  c.beginPath();
  c.ellipse(0, -42, 18, 14, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#0b0b10";
  c.beginPath();
  c.arc(-7, -45, 3, 0, Math.PI * 2);
  c.arc(7, -45, 3, 0, Math.PI * 2);
  c.fill();

  c.strokeStyle = "#ff2d3a";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(0, -55);
  c.lineTo(0, -68);
  c.moveTo(0, -68);
  c.lineTo(-6, -76);
  c.moveTo(0, -68);
  c.lineTo(6, -76);
  c.stroke();

  c.restore();
}

function shade(c, x, y, w, h) {
  const g = c.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, "rgba(255,255,255,0.10)");
  g.addColorStop(0.7, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.30)");
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
}

function glass(c, x, y, w, h, r, trim, glow) {
  const v = r();

  if (v < 0.18) {
    R(c, x, y, w, h, "#07080b");
    c.strokeStyle = "#2a2d34";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, y + h * 0.3);
    c.lineTo(x + w * 0.6, y + h * 0.7);
    c.lineTo(x + w, y + h * 0.5);
    c.stroke();
  } else if (v < 0.3) {
    R(c, x, y, w, h, glow);
  } else {
    R(c, x, y, w, h, "#1d2630");
    R(c, x, y, w, Math.max(3, h * 0.12), "#3a4a5c");
  }

  c.strokeStyle = trim;
  c.lineWidth = 3;
  c.strokeRect(x, y, w, h);
}

function door(c, cx, base, trim) {
  R(c, cx - 64, base - 186, 128, 186, trim);

  const g = c.createLinearGradient(0, base - 176, 0, base);
  g.addColorStop(0, "#05060a");
  g.addColorStop(1, "#2a1c12");
  c.fillStyle = g;
  c.fillRect(cx - 55, base - 176, 110, 176);
  R(c, cx - 72, base - 8, 144, 8, "#55514b");
}

function damage(c, L, top, bw, hgt, r, n) {
  for (let i = 0; i < n; i++) {
    R(c, L + 20 + r() * (bw - 70), top + 20 + r() * (hgt * 0.4), 14 + r() * 24,
      60 + r() * 120, "rgba(0,0,0,0.16)");
  }

  c.strokeStyle = "rgba(0,0,0,0.5)";
  c.lineWidth = 3;

  for (let i = 0; i < 3; i++) {
    let x = L + 30 + r() * (bw - 60);
    let y = top + 10 + r() * 30;

    c.beginPath();
    c.moveTo(x, y);

    for (let k = 0; k < 5; k++) {
      x += (r() - 0.5) * 36;
      y += 24 + r() * 30;
      c.lineTo(x, y);
    }

    c.stroke();
  }
}

// ---- Auxiliares nuevos para las fachadas ampliadas ----

// Columna con base y capitel
function pillar(c, x, top, base, col) {
  R(c, x - 14, top, 28, base - top, col);
  R(c, x - 20, top, 40, 10, "#d8d2c0");
  R(c, x - 20, base - 10, 40, 10, "#d8d2c0");
    R(c, x - 14, top + 10, 5, base - top - 20, "rgba(255,255,255,0.18)");
  R(c, x + 9, top + 10, 5, base - top - 20, "rgba(0,0,0,0.25)");
}

// Cruz sencilla
function crossSign(c, cx, cy, s, col) {
  R(c, cx - 5 * s, cy - 20 * s, 10 * s, 40 * s, col);
  R(c, cx - 14 * s, cy - 10 * s, 28 * s, 9 * s, col);
}


    
function building(c, W, H, o) {
  const r = makeRng(o.seed);
  const L = 20;
  const bw = o.bw;
  const base = H - 14;
  const cx = L + bw / 2;
  const top = base - o.wall;
  const t = o.type;

  c.fillStyle = "rgba(0,0,0,0.32)";
  c.beginPath();
  c.ellipse(cx, base, bw * 0.56, 11, 0, 0, Math.PI * 2);
  c.fill();

  if (t === "office") {
    const pts = [[L, base]];

    for (let x = L; x <= L + bw; x += 28) pts.push([x, top + r() * o.jag]);

    pts.push([L + bw, base]);
    P(c, pts, o.color);
  } else if (t !== "cave") {
    R(c, L, top, bw, o.wall, o.color);
  }

  if (t !== "cave") shade(c, L, top, bw, o.wall);

  // ---- Techo ----
  if (t === "house" && o.gable) {
    P(c, [[L - 16, top], [cx, top - 104], [L + bw + 16, top]], o.roof);
    P(c, [[cx, top - 104], [L + bw + 16, top], [cx, top]], "rgba(0,0,0,0.25)");
    R(c, L + bw - 100, top - 92, 36, 70, "#5a4a3c");
    P(c, [[cx - 50, top - 40], [cx - 10, top - 70], [cx + 20, top - 30], [cx - 20, top - 10]], "#0a0a0c");
  } else if (t !== "office" && t !== "cave" && t !== "bank") {
    R(c, L - 8, top - 16, bw + 16, 16, o.trim);
  }

  // ---- Por tipo ----
  if (t === "house") {
    glass(c, L + 40, base - 190, 74, 86, r, o.trim, "#e8a83a");
    glass(c, L + bw - 114, base - 190, 74, 86, r, o.trim, "#e8a83a");
    door(c, cx, base, o.trim);
  } else if (t === "shop") {
    glass(c, L + 26, base - 170, 120, 100, r, o.trim, "#e8d9a0");
    glass(c, L + bw - 146, base - 170, 120, 100, r, o.trim, "#e8d9a0");
    door(c, cx, base, o.trim);

    for (let x = L, k = 0; x < L + bw; x += 30, k++) {
      R(c, x, top + 96, 30, 44, k % 2 ? "#e8e0d0" : o.accent);
    }

    R(c, L, top + 140, bw, 5, "rgba(0,0,0,0.35)");
    R(c, L + 24, top + 14, bw - 48, 64, "#161a20");
    c.strokeStyle = o.accent;
    c.lineWidth = 3;
    c.strokeRect(L + 24, top + 14, bw - 48, 64);
    T(c, o.text, cx, top + 47, 40, "#f2e8c8", bw - 80, o.accent);
  } else if (t === "workshop") {
    glass(c, L + 30, base - 180, 90, 80, r, o.trim, "#e8a83a");
    door(c, cx, base, o.trim);

    const gx = L + bw - 190;
    R(c, gx, base - 200, 160, 200, "#5c5f66");

    for (let y = base - 200; y < base; y += 16) R(c, gx, y, 160, 3, "#3a3d44");

    R(c, gx, base - 56, 160, 56, "#0a0a0c");
    R(c, L + 24, top + 14, bw - 48, 58, "#161a20");
    c.strokeStyle = o.accent;
    c.lineWidth = 3;
    c.strokeRect(L + 24, top + 14, bw - 48, 58);
    T(c, o.text, cx, top + 43, 38, "#f2e8c8", bw - 140, o.accent);
  } else if (t === "hospital") {
    R(c, cx - 150, top - 90, 300, 90, o.color);
    R(c, cx - 10, top - 80, 20, 56, "#d63b3b");
    R(c, cx - 28, top - 62, 56, 20, "#d63b3b");

    for (const ry of [top + 100, top + 215]) {
      for (let i = 0; i < 8; i++) {
        glass(c, L + 40 + i * ((bw - 80) / 8), ry, 62, 74, r, o.trim, "#9ae8f0");
      }
    }

    for (let i = 0; i < 8; i++) {
      const x = L + 40 + i * ((bw - 80) / 8);
      if (Math.abs(x + 31 - cx) > 140) glass(c, x, base - 170, 62, 90, r, o.trim, "#9ae8f0");
    }

    door(c, cx, base, o.trim);
    R(c, cx - 130, base - 214, 260, 18, "#d63b3b");
    R(c, cx - 120, base - 196, 10, 196, "#aab4bc");
    R(c, cx + 110, base - 196, 10, 196, "#aab4bc");
    R(c, cx - 220, top + 16, 440, 60, "#0e5a66");
    T(c, o.text, cx, top + 46, 44, "#ffffff", 400, "#30e0ff");
  } else if (t === "office") {
    const cols = Math.floor(bw / 80);
    const cw = (bw - 40) / cols;

    for (let y = top + o.jag + 30; y < base - 260; y += 62) {
      for (let i = 0; i < cols; i++) glass(c, L + 20 + i * cw + 6, y, cw - 14, 44, r, "#2a2f38", "#2fd6e8");
    }

    R(c, L, base - 240, bw, 240, "#10171e");
    R(c, L, base - 244, bw, 6, o.trim);
    door(c, cx, base, "#2a2f38");
    R(c, cx - 140, base - 330, 280, 54, "#0b0e13");
    c.strokeStyle = "#30e0ff";
    c.lineWidth = 3;
    c.strokeRect(cx - 140, base - 330, 280, 54);
    T(c, "NEXARA", cx, base - 303, 38, "#30e0ff", 250, "#30e0ff");

    R(c, L + 30, top + o.jag + 40, 70, 130, "#8a1c24");
    emblem(c, L + 65, top + o.jag + 108, 0.3, "#e8c23a", "#5a0f16");

    c.strokeStyle = "#7a3a22";
    c.lineWidth = 3;

    for (let i = 0; i < 6; i++) {
      const x = L + 20 + r() * (bw - 40);
      c.beginPath();
      c.moveTo(x, top + o.jag);
      c.lineTo(x + (r() - 0.5) * 20, top + o.jag - 30 - r() * 20);
      c.stroke();
    }
  } else if (t === "metro") {
    glass(c, L + 30, base - 150, 90, 70, r, o.trim, "#30e0ff");
    glass(c, L + bw - 120, base - 150, 90, 70, r, o.trim, "#30e0ff");
    door(c, cx, base, o.trim);
    R(c, cx - 130, top + 20, 260, 60, "#0a1a20");
    c.strokeStyle = "#30e0ff";
    c.lineWidth = 3;
    c.strokeRect(cx - 130, top + 20, 260, 60);
    T(c, "METRO", cx, top + 51, 42, "#30e0ff", 230, "#30e0ff");
    R(c, cx - 90, base - 214, 180, 14, o.trim);
  } else if (t === "bunker") {
    // Sirve también para cuarteles, comisaría, saqueadores y puesto de control
    R(c, L + 40, top + 56, 90, 16, "#05070a");
    R(c, L + bw - 130, top + 56, 90, 16, "#05070a");
    door(c, cx, base, o.trim);

    const sw = Math.min(bw - 80, 260);
    R(c, cx - sw / 2, top + 14, sw, 34, o.sign || "#3a3d28");
    T(c, o.text || "PUESTO 9", cx, top + 31, 24, "#d8d2b0", sw - 20);

    for (let x = L - 6; x < L + bw; x += 38) {
      if (Math.abs(x + 19 - cx) < 90) continue;
      c.fillStyle = "#a8966a";
      c.beginPath();
      c.ellipse(x + 19, base - 12, 20, 12, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.ellipse(x + 38, base - 34, 20, 12, 0, 0, Math.PI * 2);
      c.fill();
    }

    R(c, L + bw - 40, top - 70, 5, 70, "#4a4f57");
    R(c, L + bw - 35, top - 70, 30, 18, o.flag || "#c83a2a");
  } else if (t === "lab") {
    for (let x = L + 70; x < L + bw; x += 70) R(c, x, top, 3, o.wall, "rgba(0,0,0,0.25)");

    R(c, L + 30, top + 100, bw - 60, 60, "#0f2a33");

    for (let x = L + 40; x < L + bw - 40; x += 90) R(c, x, top + 108, 70, 44, "rgba(48,224,255,0.45)");

        door(c, cx, base, o.trim);
    R(c, cx - 160, top + 20, 320, 54, "#10171e");
    c.strokeStyle = "#30e0ff";
    c.lineWidth = 3;
    c.strokeRect(cx - 160, top + 20, 320, 54);
    T(c, "LÁZARO-3", cx, top + 48, 36, "#30e0ff", 290, "#30e0ff");

    c.fillStyle = "#8a949c";
    c.beginPath();
    c.ellipse(L + 120, top - 30, 60, 22, -0.4, 0, Math.PI * 2);
    c.fill();
    R(c, L + 116, top - 30, 8, 30, "#5a626a");
  } else if (t === "bank") {
    P(c, [[L - 10, top], [cx, top - 70], [L + bw + 10, top]], o.trim);
    P(c, [[L + 30, top - 4], [cx, top - 52], [L + bw - 30, top - 4]], "#2a2d34");
    R(c, L - 10, top - 6, bw + 20, 10, o.trim);

    for (let i = 0; i < 6; i++) pillar(c, L + 50 + i * ((bw - 100) / 5), top + 70, base - 10, "#bfb8a6");

    R(c, L + 40, top + 14, bw - 80, 42, "#161a20");
    c.strokeStyle = "#e8c23a";
    c.lineWidth = 3;
    c.strokeRect(L + 40, top + 14, bw - 80, 42);
    T(c, "BANCO CENTRAL", cx, top + 35, 28, "#e8c23a", bw - 110, "#e8c23a");

    door(c, cx, base, "#2a2f38");
    R(c, L - 10, base - 10, bw + 20, 10, "#9a948a");
  } else if (t === "church") {
    const tw = 120;

    R(c, cx - tw / 2, top - 150, tw, 150, o.color);
    shade(c, cx - tw / 2, top - 150, tw, 150);
    P(c, [[cx - tw / 2 - 8, top - 150], [cx, top - 230], [cx + tw / 2 + 8, top - 150]], o.roof);
    crossSign(c, cx, top - 256, 0.8, "#d8d2c0");
    R(c, cx - 18, top - 120, 36, 56, "#05060a");

    glass(c, L + 40, base - 170, 56, 96, r, o.trim, "#e8a83a");
    glass(c, L + bw - 96, base - 170, 56, 96, r, o.trim, "#e8a83a");
    door(c, cx, base, o.trim);
    crossSign(c, cx, top + 60, 1.2, "#d8d2c0");
  } else if (t === "motel") {
    R(c, L, top + 130, bw, 8, o.trim);

    for (let i = 0; i < 4; i++) {
      const x = L + 30 + i * ((bw - 60) / 4);
      R(c, x, top + 56, 56, 74, o.trim);
      R(c, x + 6, top + 62, 44, 68, "#0b0e13");
    }

    R(c, cx - 110, top + 8, 220, 40, "#161a20");
    c.strokeStyle = "#e8458a";
    c.lineWidth = 3;
    c.strokeRect(cx - 110, top + 8, 220, 40);
    T(c, "MOTEL", cx, top + 28, 32, "#ffd0e8", 200, "#e8458a");

    glass(c, L + 30, base - 150, 80, 80, r, o.trim, "#e8a83a");
    glass(c, L + bw - 110, base - 150, 80, 80, r, o.trim, "#e8a83a");
    door(c, cx, base, o.trim);
  } else if (t === "cave") {
    const pts = [[L, base]];

    for (let x = L; x <= L + bw; x += 30) {
      const k = (x - cx) / (bw / 2);
      pts.push([x, top + k * k * o.wall * 0.55 + r() * 26]);
    }

    pts.push([L + bw, base]);
    P(c, pts, o.color);
    shade(c, L, top, bw, o.wall);

    for (let i = 0; i < 8; i++) {
      c.fillStyle = "rgba(255,255,255,0.07)";
      c.beginPath();
      c.ellipse(L + 20 + r() * (bw - 40), top + 70 + r() * 120, 18 + r() * 22, 10 + r() * 10, 0, 0, Math.PI * 2);
      c.fill();
    }

    c.fillStyle = "#05060a";
    c.beginPath();
    c.moveTo(cx - 78, base);
    c.lineTo(cx - 78, base - 100);
    c.ellipse(cx, base - 100, 78, 80, 0, Math.PI, 0);
    c.lineTo(cx + 78, base);
    c.closePath();
    c.fill();

    R(c, cx - 88, base - 120, 12, 120, "#5a4632");
    R(c, cx + 76, base - 120, 12, 120, "#5a4632");
    R(c, cx - 92, base - 128, 184, 12, "#5a4632");
    R(c, cx - 60, base - 236, 120, 28, "#3a2d22");
    T(c, "CUEVA", cx, base - 222, 18, "#d8d2b0", 110);
  }

  if (t !== "metro" && t !== "cave") damage(c, L, top, bw, o.wall, r, t === "office" ? 8 : 4);

  // Edificio destruido por una explosión (cuartel del desierto)
  if (o.ruin) {
    c.globalCompositeOperation = "destination-out";
    P(c, [[L + bw * 0.55, top - 2], [L + bw * 0.7, top + 50], [L + bw * 0.62, top + 80],
      [L + bw * 0.8, top + 60], [L + bw * 0.92, top + 110], [L + bw + 10, top + 90],
      [L + bw + 10, top - 10]], "#000");
    c.globalCompositeOperation = "source-over";

    for (let i = 0; i < 7; i++) {
      c.fillStyle = "rgba(0,0,0,0.45)";
      c.beginPath();
      c.ellipse(L + r() * bw, top + r() * o.wall * 0.8, 30 + r() * 40, 20 + r() * 30, 0, 0, Math.PI * 2);
      c.fill();
    }
  }
}

function billboard(c, W, H) {
  R(c, 90, 380, 12, 126, "#2a2d34");
  R(c, 238, 380, 12, 126, "#2a2d34");
  R(c, 60, 498, 220, 12, "#1c1d22");
  c.fillStyle = "rgba(0,0,0,0.3)";
  c.beginPath();
  c.ellipse(170, 510, 130, 9, 0, 0, Math.PI * 2);
  c.fill();

  R(c, 20, 10, 300, 390, "#1a1d24");

  const g = c.createLinearGradient(0, 20, 0, 390);
  g.addColorStop(0, "#4a0e14");
  g.addColorStop(1, "#12060a");
  c.fillStyle = g;
  c.fillRect(30, 20, 280, 370);

  for (let y = 26; y < 390; y += 6) R(c, 30, y, 280, 1, "rgba(0,0,0,0.25)");

  c.strokeStyle = "#e8c23a";
  c.lineWidth = 3;
  c.strokeRect(38, 28, 264, 354);

  emblem(c, 170, 170, 1.45, "#e8c23a", "#7a1620");
  R(c, 60, 306, 220, 3, "#e8c23a");
  T(c, PARTY_NAME, 170, 346, 30, "#e8c23a", 240, "#e8c23a");

  // Esquina rota y grietas
  c.globalCompositeOperation = "destination-out";
  P(c, [[250, 10], [322, 10], [322, 70]], "#000");
  c.globalCompositeOperation = "source-over";
  c.strokeStyle = "rgba(0,0,0,0.6)";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(60, 60);
  c.lineTo(110, 120);
  c.lineTo(90, 170);
  c.moveTo(250, 250);
  c.lineTo(210, 300);
  c.stroke();
}

// Tamaño del lienzo = ancho del edificio + 40, alto + 24
const SPECS = {
  b_house_a: { bw: 380, bh: 330, wall: 226, type: "house", gable: true, color: "#b9a58a", trim: "#6b5a44", roof: "#6b3b2e", seed: 11 },
  b_house_b: { bw: 380, bh: 330, wall: 300, type: "house", gable: false, color: "#8f9aa3", trim: "#4a4f57", roof: "#4a4f57", seed: 12 },
  b_shop: { bw: 360, bh: 330, wall: 316, type: "shop", color: "#7d8a96", trim: "#3d4651", accent: "#c83a2a", text: "TIENDA", seed: 13 },
  b_pharmacy: { bw: 360, bh: 330, wall: 316, type: "shop", color: "#9aa8a4", trim: "#3d5a52", accent: "#2f9a6a", text: "FARMACIA", seed: 14 },
  b_workshop: { bw: 480, bh: 340, wall: 324, type: "workshop", color: "#8a7358", trim: "#4a3d2e", accent: "#e8a83a", text: "TALLER", seed: 15 },
  b_hospital: { bw: 800, bh: 560, wall: 460, type: "hospital", color: "#cfd4d8", trim: "#7a848c", text: "HOSPITAL", seed: 16 },
  b_office_a: { bw: 560, bh: 1000, wall: 990, type: "office", jag: 70, color: "#4c5560", trim: "#2a2f38", seed: 17 },
  b_office_b: { bw: 520, bh: 900, wall: 890, type: "office", jag: 60, color: "#5a5650", trim: "#2a2f38", seed: 18 },
  b_metro: { bw: 520, bh: 300, wall: 284, type: "metro", color: "#6a665f", trim: "#3d3a36", seed: 19 },
  b_bunker: { bw: 420, bh: 260, wall: 200, type: "bunker", color: "#6a6a52", trim: "#3a3d28", seed: 20 },
  b_lab: { bw: 700, bh: 420, wall: 404, type: "lab", color: "#4c5560", trim: "#2b333b", seed: 21 },

  // Ciudad ampliada
  b_bank: { bw: 480, bh: 400, wall: 300, type: "bank", color: "#b8b2a2", trim: "#6a6458", seed: 22 },
  b_barracks: { bw: 560, bh: 280, wall: 210, type: "bunker", color: "#5e6650", trim: "#343a2c", sign: "#2a3022", text: "CUARTEL", flag: "#8a1c24", seed: 23 },
  b_police: { bw: 420, bh: 280, wall: 210, type: "bunker", color: "#4a5a7a", trim: "#2a3550", sign: "#1a2238", text: "COMISARÍA", flag: "#3a5ac8", seed: 24 },

  // Desierto
  b_gas: { bw: 420, bh: 330, wall: 316, type: "shop", color: "#8a8f96", trim: "#4a4f57", accent: "#e8a83a", text: "GASOLINERA", seed: 25 },
  b_motel: { bw: 480, bh: 340, wall: 300, type: "motel", color: "#8a6a5a", trim: "#4a3428", seed: 26 },
  b_church: { bw: 380, bh: 500, wall: 210, type: "church", color: "#b8aa94", trim: "#5a4e3c", roof: "#5a3a2e", seed: 27 },
  b_milbase: { bw: 700, bh: 330, wall: 260, type: "bunker", color: "#5a5a48", trim: "#2e3022", sign: "#2a2a20", text: "CUARTEL 7", flag: "#5a1a1a", ruin: true, seed: 28 },

  // Cañón
  b_cantina: { bw: 360, bh: 330, wall: 316, type: "shop", color: "#7a5f48", trim: "#3a2d22", accent: "#b8452a", text: "CANTINA", seed: 29 },
  b_dronesh: { bw: 480, bh: 340, wall: 324, type: "workshop", color: "#6a7078", trim: "#3a3d44", accent: "#30e0ff", text: "DRONES", seed: 30 },
  b_asamblea: { bw: 360, bh: 330, wall: 316, type: "shop", color: "#6f7a6a", trim: "#3a463a", accent: "#e8c23a", text: "ASAMBLEA", seed: 31 },
  b_raid_hq: { bw: 560, bh: 280, wall: 210, type: "bunker", color: "#7a5a46", trim: "#3a2d22", sign: "#2a1e16", text: "SAQUEADORES", flag: "#d63b3b", seed: 32 },
  b_market: { bw: 420, bh: 330, wall: 316, type: "shop", color: "#6a4a6a", trim: "#3a2a3a", accent: "#d63bb0", text: "MERCADO", seed: 33 },
  b_cave: { bw: 360, bh: 330, wall: 300, type: "cave", color: "#6a5f55", trim: "#3a342e", seed: 34 },

  // Arkadia
  b_control: { bw: 460, bh: 280, wall: 210, type: "bunker", color: "#5a6a78", trim: "#2b333b", sign: "#10171e", text: "CONTROL ARKADIA", flag: "#30e0ff", seed: 35 }
};

export function createCityTextures(scene) {
  for (const [key, o] of Object.entries(SPECS)) {
    cv(scene, key, o.bw + 40, o.bh + 24, (c, W, H) => building(c, W, H, o));
  }

  cv(scene, "b_billboard", 340, 520, billboard);
}
