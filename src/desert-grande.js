import { DesertScene } from "./desert.js";

// Mapa grande: 14400 x 10800 px (225 x 169 casillas de 64)
export class DesertGrandScene extends DesertScene {
  constructor() {
    super("DesertGrandScene", { w: 14400, h: 10800, seed: 7 });
  }
}
