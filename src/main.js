import { MenuScene, LoadingScene } from "./game.js";
import { DesertScene } from "./desert.js";
import { DesertGrandScene } from "./desert-grande.js";
import { PauseScene } from "./pause-scene.js";
import { ControlsEditorScene } from "./controls-editor-scene.js";

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  parent: "game",

  render: {
    pixelArt: true
  },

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

  scene: [
    MenuScene,
    LoadingScene,
    DesertScene,
    DesertGrandScene,
    PauseScene,
    ControlsEditorScene
  ]
};

new Phaser.Game(config);
