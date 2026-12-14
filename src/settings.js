const SETTINGS_KEY = "themexSettings";
const SAVE_KEY = "themexSave";

const DEFAULT_CONTROLS = {
  scale: 1,
  opacity: 0.85,
  layout: {
    left: { x: 46, y: 376 },
    right: { x: 198, y: 376 },
    up: { x: 122, y: 312 },
    down: { x: 122, y: 392 },
    hood: { x: 688, y: 40 },
    mask: { x: 752, y: 40 }
  }
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function num(value, fallback, min, max) {
  const n = Number(value);

  if (!Number.isFinite(n)) return fallback;

  return Math.min(max, Math.max(min, n));
}

function load() {
  const settings = {
    music: 1,
    sfx: 1,
    controls: clone(DEFAULT_CONTROLS)
  };

  try {
    const raw = localStorage.getItem(SETTINGS_KEY);

    if (raw) {
      const data = JSON.parse(raw);

      settings.music = num(data.music, 1, 0, 1);
      settings.sfx = num(data.sfx, 1, 0, 1);

      if (data.controls) {
        settings.controls.scale = num(data.controls.scale, 1, 0.75, 1.5);
        settings.controls.opacity = num(data.controls.opacity, 0.85, 0.3, 1);

        for (const key of Object.keys(settings.controls.layout)) {
          const p = data.controls.layout && data.controls.layout[key];

          if (p) {
            settings.controls.layout[key] = {
              x: num(p.x, settings.controls.layout[key].x, 0, 800),
              y: num(p.y, settings.controls.layout[key].y, 0, 450)
            };
          }
        }
      }
    }
  } catch (error) {
    // Si los datos guardados están dañados se usan los valores por defecto
  }

  return settings;
}

let cache = null;

export const Settings = {
  get() {
    if (!cache) cache = load();
    return cache;
  },

  save() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.get()));
    } catch (error) {
      // Almacenamiento no disponible
    }
  },

  defaultControls() {
    return clone(DEFAULT_CONTROLS);
  }
};

export function applyAudio(scene) {
  scene.sound.volume = Settings.get().music;
}

export const SaveGame = {
  exists() {
    return this.read() !== null;
  },

  read() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  },

  write(data) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (error) {
      // Almacenamiento no disponible
    }
  },

  clear() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (error) {
      // Almacenamiento no disponible
    }
  }
};
