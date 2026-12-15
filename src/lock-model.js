// Lógica pura de la ganzúa (sin Phaser), para poder probarla fuera del juego.
export class LockModel {
  constructor(level = 1, seed = 1) {
    const lv = Math.max(1, Math.min(3, level | 0 || 1));

    this.level = lv;
    this.pins = 2 + lv;
    this.zoneW = [0.17, 0.14, 0.11][lv - 1];
    this.speed = [0.95, 1.2, 1.45][lv - 1];
    this.maxStrikes = 3;

    let s = (seed | 0) || 1;
    const rnd = () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const lo = this.zoneW / 2 + 0.05;
    const hi = 1 - lo;

    this.zones = Array.from({ length: this.pins }, () => lo + rnd() * (hi - lo));
    this.index = 0;
    this.strikes = 0;
    this.pos = 0;
    this.dir = 1;
    this.done = false;
    this.ok = false;
  }

  get zone() {
    return this.zones[Math.min(this.index, this.pins - 1)];
  }

  update(dt) {
    if (this.done) return;

    this.pos += this.dir * this.speed * dt;

    if (this.pos >= 1) {
      this.pos = 1;
      this.dir = -1;
    } else if (this.pos <= 0) {
      this.pos = 0;
      this.dir = 1;
    }
  }

  // Devuelve "set", "open", "miss", "break" o null si ya terminó
  press() {
    if (this.done) return null;

    if (Math.abs(this.pos - this.zone) <= this.zoneW / 2) {
      this.index++;

      if (this.index >= this.pins) {
        this.done = true;
        this.ok = true;
        return "open";
      }

      return "set";
    }

    this.strikes++;

    if (this.strikes >= this.maxStrikes) {
      this.done = true;
      this.ok = false;
      return "break";
    }

    return "miss";
  }
}
