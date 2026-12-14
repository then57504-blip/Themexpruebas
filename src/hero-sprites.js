// Personaje 64x112 px dibujado a mano (pixel art). La hoja de sprites va incrustada
// en hero-sheet.js. Filas: abajo (frente), arriba (espalda), derecha.
// La izquierda se obtiene reflejando la derecha con flipX.
import { HERO_SHEET } from "./hero-sheet.js";

export const HERO_W = 64;
export const HERO_H = 112;

const ROWS = ["down", "up", "right"];
const COLS = ["idle", "a", "b"];

// Se mantiene por compatibilidad: por ahora no hay variantes de capucha ni máscara
export function heroVariant(hood, mask) {
  return "00";
}

// Debe llamarse antes de entrar al mapa (la pantalla de carga lo hace)
export function loadHeroSheet(scene) {
  if (scene.textures.exists("hero_sheet")) return;

  scene.textures.once("addtexture-hero_sheet", () => {
    const tex = scene.textures.get("hero_sheet");

    ROWS.forEach((dir, r) => {
      COLS.forEach((col, c) => {
        tex.add(`${dir}_${col}`, 0, c * HERO_W, r * HERO_H, HERO_W, HERO_H);
      });
    });
  });

  scene.textures.addBase64("hero_sheet", HERO_SHEET);
}

export function createHeroTextures(scene) {
  loadHeroSheet(scene);
}

export function createHeroAnimations(scene) {
  const tex = scene.textures.get("hero_sheet");

  for (const dir of ROWS) {
    if (scene.anims.exists(`hero_${dir}_idle`)) continue;
    if (!tex || !tex.has(`${dir}_idle`)) continue;

    const f = name => ({ key: "hero_sheet", frame: `${dir}_${name}` });

    scene.anims.create({
      key: `hero_${dir}_idle`,
      frames: [f("idle")],
      frameRate: 1,
      repeat: -1
    });

    scene.anims.create({
      key: `hero_${dir}_walk`,
      frames: [f("a"), f("idle"), f("b"), f("idle")],
      frameRate: 8,
      repeat: -1
    });
  }
}
