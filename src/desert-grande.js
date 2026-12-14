import { DesertScene } from "./desert.js";

// Mapa grande: 9600 x 7200 px (150 x 112 casillas de 64)
export class DesertGrandScene extends DesertScene {
  constructor() {
    super("DesertGrandScene", { w: 9600, h: 7200, seed: 7 });
  }
}
