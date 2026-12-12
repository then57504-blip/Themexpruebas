import { MenuScene, LoadingScene } from "./game.js";
import { DesertScene } from "./desert.js";

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  parent: "game",

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  physics: {
    default: "arcade",
    arcade: {
      debug: false
    }
  },

  scene: [MenuScene, LoadingScene, DesertScene]
};

new Phaser.Game(config);
