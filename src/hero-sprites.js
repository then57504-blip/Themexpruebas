// Héroe 64x112 px, vista lateral, dibujado por código (esqueleto + sombreado).
// Cada fotograma se rasteriza pixel a pixel, así que no hay que dibujar letras a mano.

export const HERO_W = 64;
export const HERO_H = 112;
const W = HERO_W;
const H = HERO_H;
const GROUND = 111; // borde inferior (en px) donde apoya el pie más bajo

// [luz, base, sombra, oscuro]
const MATS = {
  skin: [0xfbe6d6, 0xf2d6c2, 0xd2a88f, 0x8f6552],
  hair: [0x3a3a46, 0x24242c, 0x16161b, 0x0a0a0d],
  jacket: [0x7b5b47, 0x5d4333, 0x3f2b22, 0x22160f],
  jacketB: [0x5a4234, 0x43302a, 0x2c1e19, 0x160e0b],
  coat: [0x45454f, 0x2c2c34, 0x1a1a20, 0x0b0b0e],
  pants: [0x575462, 0x3a3844, 0x26242d, 0x14131a],
  pantsB: [0x403e4a, 0x2b2933, 0x1b1a21, 0x0e0d12],
  boot: [0x68626c, 0x38343c, 0x211f25, 0x0c0b0e],
  bootB: [0x4a464f, 0x2a272f, 0x19171c, 0x09080b],
  glove: [0x5d5a66, 0x302f35, 0x1d1c21, 0x0c0b0f],
  gloveB: [0x45434d, 0x242329, 0x151418, 0x08080a],
  scarf: [0xffffff, 0xf0ebe3, 0xc9c1b5, 0x877f74],
  belt: [0x7a5532, 0x56391f, 0x3a2713, 0x20150a],
  gold: [0xfff0a8, 0xe3b94a, 0xa87d22, 0x5f4311],
  mask: [0x3a3a44, 0x1f1f26, 0x111116, 0x050507],
  white: [0xffffff, 0xf4f0ea, 0xd8d2c8, 0x8a847a],
  green: [0x7be58f, 0x2fa356, 0x1c7038, 0x0d3a1c],
  black: [0x1a1a1a, 0x1a1a1a, 0x1a1a1a, 0x0a0a0a]
};
const MAT_NAMES = Object.keys(MATS);
const M = {};
MAT_NAMES.forEach((n, i) => { M[n] = i; });
const OUTLINE = 0x120f11;

// Luz desde arriba y delante
const LX = 0.42;
const LY = -0.9;

const rad = a => (a * Math.PI) / 180;
const dir = a => [Math.sin(rad(a)), Math.cos(rad(a))]; // 0 = abajo, + = adelante

class Raster {
  constructor() {
    this.mat = new Int16Array(W * H).fill(-1);
    this.tone = new Uint8Array(W * H);
    this.layer = new Uint8Array(W * H);
    this.cur = 0;
  }

  begin(id) {
    this.cur = id;
  }

  paint(x, y, m, o, dot, rel) {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = y * W + x;
    if (o.over !== undefined && this.layer[i] !== o.over) return;
    if (o.where && !o.where(x + 0.5, y + 0.5)) return;
    let t;
    if (o.tone !== undefined) {
      t = o.tone;
    } else {
      const v = dot * Math.min(1, rel * 1.7);
      t = v > 0.34 ? 0 : v < -0.3 ? 2 : 1;
    }
    this.mat[i] = M[m];
    this.tone[i] = t;
    if (!o.keep) this.layer[i] = this.cur;
  }

  capsule(x0, y0, x1, y1, r0, r1, m, o = {}) {
    const rm = Math.max(r0, r1) + 1;
    const ax = Math.max(0, Math.floor(Math.min(x0, x1) - rm));
    const bx = Math.min(W - 1, Math.ceil(Math.max(x0, x1) + rm));
    const ay = Math.max(0, Math.floor(Math.min(y0, y1) - rm));
    const by = Math.min(H - 1, Math.ceil(Math.max(y0, y1) + rm));
    const dx = x1 - x0;
    const dy = y1 - y0;
    const l2 = dx * dx + dy * dy || 1e-6;
    for (let y = ay; y <= by; y++) {
      for (let x = ax; x <= bx; x++) {
        const px = x + 0.5;
        const py = y + 0.5;
        let t = ((px - x0) * dx + (py - y0) * dy) / l2;
        t = Math.max(0, Math.min(1, t));
        const ex = px - (x0 + dx * t);
        const ey = py - (y0 + dy * t);
        const d = Math.hypot(ex, ey);
        const r = r0 + (r1 - r0) * t;
        if (d > r) continue;
        this.paint(x, y, m, o, d > 0.001 ? (ex * LX + ey * LY) / d : 0, d / r);
      }
    }
  }

  ellipse(cx, cy, rx, ry, m, o = {}) {
    const ax = Math.max(0, Math.floor(cx - rx - 1));
    const bx = Math.min(W - 1, Math.ceil(cx + rx + 1));
    const ay = Math.max(0, Math.floor(cy - ry - 1));
    const by = Math.min(H - 1, Math.ceil(cy + ry + 1));
    for (let y = ay; y <= by; y++) {
      for (let x = ax; x <= bx; x++) {
        const nx = (x + 0.5 - cx) / rx;
        const ny = (y + 0.5 - cy) / ry;
        const d = Math.hypot(nx, ny);
        if (d > 1) continue;
        this.paint(x, y, m, o, d > 0.001 ? (nx * LX + ny * LY) / d : 0, d);
      }
    }
  }

  toRGBA() {
    const out = new Uint8ClampedArray(W * H * 4);
    const set = (i, c) => {
      out[i * 4] = (c >> 16) & 255;
      out[i * 4 + 1] = (c >> 8) & 255;
      out[i * 4 + 2] = c & 255;
      out[i * 4 + 3] = 255;
    };
    const has = (x, y) => x >= 0 && y >= 0 && x < W && y < H && this.mat[y * W + x] >= 0;
    const N = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (this.mat[i] < 0) {
          if (N.some(([ox, oy]) => has(x + ox, y + oy))) set(i, OUTLINE);
          continue;
        }
        const L = this.layer[i];
        const edge = N.some(([ox, oy]) => {
          const nx = x + ox;
          const ny = y + oy;
          return has(nx, ny) && this.layer[ny * W + nx] < L;
        });
        const name = MAT_NAMES[this.mat[i]];
        set(i, MATS[name][edge ? 3 : this.tone[i]]);
      }
    }
    return out;
  }
}

// ---------- Esqueleto ----------
const THIGH = 23;
const SHIN = 22;
const UARM = 16;
const FARM = 15;
const TORSO = 27;

function solve(p) {
  const lean = p.lean || 0;
  const up = [Math.sin(rad(lean)), -Math.cos(rad(lean))];
  const pv = [Math.cos(rad(lean)), Math.sin(rad(lean))];
  const len = TORSO + (p.bob || 0);
  const hip = [32 + (p.dx || 0), 0];
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k];

  const shoulder = add(hip, up, len * 0.86);
  const neck = add(hip, up, len);
  const tilt = (p.tilt || 0) + lean * 0.35;
  const hd = [Math.sin(rad(lean + (p.tilt || 0))), -Math.cos(rad(lean + (p.tilt || 0)))];
  const head = add(neck, hd, 8.5);

  const leg = ([t, s, f]) => {
    const knee = add(hip, dir(t), THIGH);
    const ankle = add(knee, dir(s), SHIN);
    const fd = dir(f);
    const toe = add(ankle, fd, 8);
    const heel = add(ankle, fd, -2.2);
    return { knee, ankle, toe, heel };
  };
  const arm = ([a, b]) => {
    const elbow = add(shoulder, dir(a), UARM);
    const wrist = add(elbow, dir(b), FARM);
    const hand = add(wrist, dir(b), 3.4);
    const db = dir(b);
    return { elbow, wrist, hand, db: { x: db[0], y: db[1] } };
  };

  const lf = leg(p.legF);
  const lb = leg(p.legB);
  const af = arm(p.armF);
  const ab = arm(p.armB);

  const bottom = Math.max(
    lf.heel[1], lf.toe[1], lf.ankle[1], lb.heel[1], lb.toe[1], lb.ankle[1]
  ) + 4.4;
  const shift = GROUND - bottom;

  const mv = pt => [pt[0], pt[1] + shift];
  const mvAll = o => {
    const r = {};
    for (const k of Object.keys(o)) r[k] = Array.isArray(o[k]) ? mv(o[k]) : o[k];
    return r;
  };

  return {
    up, pv, len, tilt,
    hip: mv(hip), shoulder: mv(shoulder), neck: mv(neck), head: mv(head),
    lf: mvAll(lf), lb: mvAll(lb), af: mvAll(af), ab: mvAll(ab),
    scarf: p.scarf === undefined ? -30 : p.scarf,
    sway: p.sway || 0
  };
}

// ---------- Dibujo ----------
function drawLeg(r, l, hip, front) {
  const pants = front ? "pants" : "pantsB";
  const boot = front ? "boot" : "bootB";
  const k = l.knee;
  const a = l.ankle;
  const mid = [k[0] + (a[0] - k[0]) * 0.5, k[1] + (a[1] - k[1]) * 0.5];
  r.capsule(hip[0], hip[1], k[0], k[1], 6.2, 5.4, pants);
  r.capsule(k[0], k[1], mid[0], mid[1], 5.4, 4.8, pants);
  r.capsule(mid[0], mid[1], a[0], a[1], 4.9, 4.5, boot);
  r.capsule(l.heel[0], l.heel[1], l.toe[0], l.toe[1], 3.9, 3.6, boot);
  // suela
  const fdx = l.toe[0] - l.heel[0];
  const fdy = l.toe[1] - l.heel[1];
  const fl = Math.hypot(fdx, fdy) || 1;
  const nx = -fdy / fl;
  const ny = fdx / fl;
  const sgn = ny >= 0 ? 1 : -1;
  r.capsule(
    l.heel[0] + nx * 2.8 * sgn, l.heel[1] + ny * 2.8 * sgn,
    l.toe[0] + nx * 2.8 * sgn, l.toe[1] + ny * 2.8 * sgn,
    1.1, 1.1, "black", { over: r.cur, tone: 2, keep: true }
  );
}

function drawArm(r, a, shoulder, front) {
  const sleeve = front ? "jacket" : "jacketB";
  const glove = front ? "glove" : "gloveB";
  const e = a.elbow;
  const w = a.wrist;
  r.capsule(shoulder[0], shoulder[1], e[0], e[1], 4.6, 4.0, sleeve);
  r.capsule(e[0], e[1], w[0], w[1], 4.0, 3.5, sleeve);
  r.capsule(
    w[0] - a.db.x * 3.5, w[1] - a.db.y * 3.5, w[0], w[1], 3.8, 3.7, glove
  );
  r.ellipse(a.hand[0], a.hand[1], 3.9, 4.1, glove);
}

function drawHead(r, S, hood, mask) {
  const [hx, hy] = S.head;
  const th = rad(S.tilt);
  const c = Math.cos(th);
  const s = Math.sin(th);
  const abs = (lx, ly) => [hx + lx * c - ly * s, hy + lx * s + ly * c];
  const loc = (px, py) => {
    const dx = px - hx;
    const dy = py - hy;
    return [dx * c + dy * s, -dx * s + dy * c];
  };
  const E = (lx, ly, rx, ry, m, o) => {
    const [ax, ay] = abs(lx, ly);
    r.ellipse(ax, ay, rx, ry, m, o);
  };
  const C = (x0, y0, x1, y1, r0, r1, m, o) => {
    const [ax, ay] = abs(x0, y0);
    const [bx, by] = abs(x1, y1);
    r.capsule(ax, ay, bx, by, r0, r1, m, o);
  };
  const sway = S.sway;

  // cuello, cuello alto y bufanda
  r.begin(6);
  const [sx, sy] = S.shoulder;
  r.capsule(sx, sy, hx, hy + 2, 4.2, 4.0, "skin");
  r.capsule(
    sx - S.up[0], sy - S.up[1], S.neck[0], S.neck[1] + 1, 7, 5.6, "coat"
  );
  const nb = [S.neck[0] - S.up[0] * 1, S.neck[1] - S.up[1] * 1 + 2];
  r.capsule(nb[0] - S.pv[0] * 5.5, nb[1] - S.pv[1] * 5.5, nb[0] + S.pv[0] * 5.5, nb[1] + S.pv[1] * 5.5, 2.9, 2.9, "scarf");
  const d1 = dir(S.scarf);
  const d2 = dir(S.scarf + 28);
  const p0 = [nb[0] - S.pv[0] * 5.5, nb[1] - S.pv[1] * 5.5];
  const p1 = [p0[0] + d1[0] * 8, p0[1] + d1[1] * 8];
  const p2 = [p1[0] + d2[0] * 7, p1[1] + d2[1] * 7];
  r.capsule(p0[0], p0[1], p1[0], p1[1], 2.9, 2.5, "scarf");
  r.capsule(p1[0], p1[1], p2[0], p2[1], 2.5, 1.5, "scarf");

  // cabeza
  r.begin(7);
  E(0, 0, 9.6, 10.8, "skin");
  E(3, 5.8, 6.3, 4.9, "skin");
  E(9.9, 1.5, 1.7, 2.2, "skin");

  // pelo
  const faceRegion = (lx, ly) => lx > 0.4 && ly > -4.6 + lx * 0.14;
  if (!hood) {
    r.begin(8);
    const [hxx, hyy] = abs(-1.8, -3.2);
    r.ellipse(hxx, hyy, 11.4, 11, "hair", {
      where: (px, py) => {
        const [lx, ly] = loc(px, py);
        return !faceRegion(lx, ly);
      }
    });
    C(-3, -9, -10 - sway * 0.5, -14 + sway * 0.2, 3.8, 0.6, "hair");
    C(-7, -5, -15 - sway * 0.6, -8.5 + sway * 0.3, 4.0, 0.6, "hair");
    C(-9, 0, -16 - sway * 0.6, 1.5 + sway * 0.4, 3.8, 0.6, "hair");
    C(3, -10, 6 - sway * 0.2, -15.5, 3.4, 0.6, "hair");
    C(-1, -11, -4 - sway * 0.3, -16, 3.2, 0.6, "hair");
  }

  // orejas y rostro
  const keep = { keep: true };
  E(-1.6, 2.2, 2.0, 3.0, "skin", { tone: 2, keep: true });
  C(3, -4.4, 8.4, -3.5, 1.1, 0.9, "hair", { tone: 3, over: 7, keep: true });
  E(5.6, -1.0, 2.4, 2.8, "white", { tone: 1, over: 7, keep: true });
  E(6.6, -0.8, 1.5, 2.0, "green", { tone: 1, over: 7, keep: true });
  E(7.0, -0.8, 0.8, 1.15, "black", { tone: 1, over: 7, keep: true });
  E(6.3, -1.8, 0.5, 0.5, "white", { tone: 0, over: 7, keep: true });
  C(6.4, 6.0, 9.0, 5.7, 0.55, 0.55, "skin", { tone: 3, over: 7, keep: true });

  if (mask) {
    const [mx, my] = abs(3, 5.5);
    r.ellipse(mx, my, 12, 10, "mask", {
      over: 7,
      keep: true,
      where: (px, py) => {
        const [lx, ly] = loc(px, py);
        return lx > -1 && ly > 1.6 + (10.3 - lx) * 0.2;
      }
    });
  }

  if (hood) {
    r.begin(9);
    const [ox, oy] = abs(-1.8, -1.8);
    r.ellipse(ox, oy, 12.6, 13.2, "coat", {
      where: (px, py) => {
        const [lx, ly] = loc(px, py);
        const a = (lx - 7) / 7.8;
        const b = (ly - 2.4) / 9.8;
        return a * a + b * b > 1;
      }
    });
    C(-7, 4, -14 - sway * 0.2, 13, 4.8, 2.4, "coat");
  }
  return keep;
}

function drawHero(r, pose, hood, mask) {
  const S = solve(pose);

  r.begin(1);
  drawArm(r, S.ab, S.shoulder, false);

  r.begin(3);
  drawLeg(r, S.lb, S.hip, false);

  // torso
  r.begin(4);
  r.capsule(S.hip[0], S.hip[1], S.shoulder[0], S.shoulder[1], 8.2, 9.6, "jacket");
  r.capsule(S.hip[0], S.hip[1] + 1, S.hip[0] + S.up[0] * 6, S.hip[1] + S.up[1] * 6 + 1, 8.4, 8.4, "pants", { over: 4, keep: true, tone: 2 });
  const bc = [S.hip[0] + S.up[0] * 7.5, S.hip[1] + S.up[1] * 7.5];
  r.capsule(bc[0] - S.pv[0] * 10, bc[1] - S.pv[1] * 10, bc[0] + S.pv[0] * 10, bc[1] + S.pv[1] * 10, 2.2, 2.2, "belt", { over: 4, keep: true });
  r.ellipse(bc[0] + S.pv[0] * 5.8, bc[1] + S.pv[1] * 5.8, 2.1, 2.1, "gold", { over: 4, keep: true, tone: 1 });
  const zc = [S.hip[0] + S.up[0] * 18, S.hip[1] + S.up[1] * 18];
  r.capsule(zc[0] + S.pv[0] * 5, zc[1] + S.pv[1] * 5, zc[0] + S.pv[0] * 5 + S.up[0] * 8, zc[1] + S.pv[1] * 5 + S.up[1] * 8, 0.6, 0.6, "jacket", { over: 4, keep: true, tone: 3 });

  r.begin(5);
  drawLeg(r, S.lf, S.hip, true);

  drawHead(r, S, hood, mask);

  r.begin(10);
  drawArm(r, S.af, S.shoulder, true);
}

// ---------- Poses ----------
function gait(i, n, o) {
  const phi = (i / n) * Math.PI * 2;
  const leg = ph => {
    const t = o.off + o.A * Math.sin(ph);
    const k = o.flex * Math.max(0, Math.cos(ph));
    const s = t - k;
    return [t, s, 90 + s * 0.45];
  };
  const arm = ph => {
    const u = o.arm * Math.sin(ph);
    return [u + 4, u + 4 + o.bend];
  };
  const flutter = Math.sin(2 * phi + 0.6);
  return {
    lean: o.lean + flutter * 0.8,
    tilt: o.tilt,
    legF: leg(phi),
    legB: leg(phi + Math.PI),
    armF: arm(phi + Math.PI),
    armB: arm(phi),
    scarf: o.scarf + flutter * 8,
    sway: o.sway + flutter * 1.2,
    bob: 0,
    dx: o.dx || 0
  };
}

const POSES = {};

[0, 1, 2, 3].forEach(i => {
  const br = [0, 0.7, 1.4, 0.7][i];
  POSES[`idle_${i}`] = {
    lean: 2, bob: br, tilt: 2 - br * 0.5,
    legF: [8, 2, 90], legB: [-8, -3, 90],
    armF: [6 + br, 18 + br * 2], armB: [-9 - br, 0],
    scarf: -14 + br * 3, sway: br * 0.6
  };
});

for (let i = 0; i < 8; i++) {
  POSES[`walk_${i}`] = gait(i, 8, {
    off: 2, A: 22, flex: 38, lean: 4, tilt: 1, arm: 22, bend: 20, scarf: -48, sway: 2
  });
  POSES[`run_${i}`] = gait(i, 8, {
    off: 3, A: 28, flex: 90, lean: 14, tilt: 5, arm: 34, bend: 70, scarf: -95, sway: 4, dx: -3
  });
}

POSES.jump_0 = {
  dx: -3, lean: 6, tilt: -4, legF: [60, -6, 62], legB: [-18, -50, 45],
  armF: [100, 145], armB: [-55, -20], scarf: -115, sway: 4
};
POSES.jump_1 = {
  lean: 4, tilt: -5, legF: [48, -12, 72], legB: [-26, -58, 40],
  armF: [120, 160], armB: [-60, -30], scarf: -130, sway: 5
};
POSES.djump_0 = {
  dx: -9, lean: 18, tilt: 10, legF: [100, -30, 100], legB: [90, -40, 96],
  armF: [70, 140], armB: [55, 125], scarf: -20, sway: 5
};
POSES.djump_1 = {
  dx: -10, lean: 24, tilt: 14, legF: [108, -34, 100], legB: [98, -46, 96],
  armF: [80, 150], armB: [65, 135], scarf: -10, sway: 4
};
POSES.djump_2 = {
  dx: -9, lean: 12, tilt: 6, legF: [90, -22, 95], legB: [78, -36, 92],
  armF: [85, 140], armB: [70, 125], scarf: -40, sway: 6
};
POSES.fall_0 = {
  dx: -3, lean: 2, tilt: 6, legF: [26, 14, 100], legB: [-20, -30, 70],
  armF: [70, 90], armB: [-45, -55], scarf: -165, sway: 5
};
POSES.fall_1 = {
  dx: -5, lean: 0, tilt: 7, legF: [20, 6, 98], legB: [-14, -24, 72],
  armF: [78, 98], armB: [-50, -60], scarf: -155, sway: 6
};
POSES.land_0 = {
  dx: -6, lean: 18, tilt: 12, legF: [65, -15, 90], legB: [60, -20, 90],
  armF: [30, 60], armB: [12, 45], scarf: -30, sway: 3
};
POSES.land_1 = {
  lean: 14, tilt: 6, legF: [40, -5, 90], legB: [32, -12, 90],
  armF: [25, 55], armB: [8, 35], scarf: -20, sway: 2
};
POSES.skid_0 = {
  lean: -14, tilt: -6, legF: [38, 5, 112], legB: [8, -12, 80],
  armF: [70, 95], armB: [-40, -30], scarf: 25, sway: -4
};
POSES.cling_0 = {
  lean: 8, tilt: -6, legF: [38, -8, 100], legB: [14, -18, 92],
  armF: [140, 172], armB: [128, 160], scarf: -35, sway: 2, bob: 0
};
POSES.cling_1 = {
  lean: 8, tilt: -6, legF: [38, -8, 100], legB: [14, -18, 92],
  armF: [140, 172], armB: [128, 160], scarf: -28, sway: 2, bob: 0.9
};
POSES.climb_0 = {
  lean: 8, tilt: -8, legF: [58, -4, 100], legB: [10, -10, 90],
  armF: [168, 174], armB: [135, 165], scarf: -35, sway: 2
};
POSES.climb_1 = {
  lean: 8, tilt: -8, legF: [38, -14, 100], legB: [30, -14, 95],
  armF: [150, 175], armB: [150, 175], scarf: -30, sway: 2
};
POSES.climb_2 = {
  lean: 8, tilt: -8, legF: [10, -10, 90], legB: [58, -4, 100],
  armF: [135, 165], armB: [168, 174], scarf: -35, sway: 2
};
POSES.climb_3 = {
  lean: 8, tilt: -8, legF: [30, -14, 95], legB: [38, -14, 100],
  armF: [150, 175], armB: [150, 175], scarf: -30, sway: 2
};

const VARIANTS = ["00", "01", "10", "11"];

export function heroVariant(hood, mask) {
  return `${hood ? 1 : 0}${mask ? 1 : 0}`;
}

export function renderHeroFrame(frame, variant) {
  const r = new Raster();
  drawHero(r, POSES[frame], variant[0] === "1", variant[1] === "1");
  return { rgba: r.toRGBA(), mat: r.mat, tone: r.tone, names: MAT_NAMES };
}

export const HERO_FRAMES = Object.keys(POSES);

export function createHeroTextures(scene) {
  for (const variant of VARIANTS) {
    for (const frame of HERO_FRAMES) {
      const key = `hero_${variant}_${frame}`;
      if (scene.textures.exists(key)) continue;

      const { rgba } = renderHeroFrame(frame, variant);
      const tex = scene.textures.createCanvas(key, W, H);
      const ctx = tex.getContext();
      ctx.putImageData(new ImageData(rgba, W, H), 0, 0);
      tex.refresh();
    }
  }
}

export function createHeroAnimations(scene) {
  const seq = (name, count) =>
    Array.from({ length: count }, (_, i) => `${name}_${i}`);

  for (const variant of VARIANTS) {
    const make = (name, frames, frameRate, repeat) => {
      const key = `hero_${variant}_${name}`;
      if (scene.anims.exists(key)) return;
      scene.anims.create({
        key,
        frames: frames.map(f => ({ key: `hero_${variant}_${f}` })),
        frameRate,
        repeat
      });
    };

    make("idle", seq("idle", 4), 4, -1);
    make("walk", seq("walk", 8), 11, -1);
    make("run", seq("run", 8), 17, -1);
    make("jump", seq("jump", 2), 8, 0);
    make("djump", seq("djump", 3), 12, -1);
    make("fall", seq("fall", 2), 6, -1);
    make("land", seq("land", 2), 14, 0);
    make("skid", ["skid_0"], 1, -1);
    make("cling", seq("cling", 2), 3, -1);
    make("climb", seq("climb", 4), 8, -1);
  }
      }
