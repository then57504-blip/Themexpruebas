// Personaje 32x56 px, vista lateral. Cada letra es un pixel.
const PAL = {
  K: 0x1a1618,
  H: 0x141418,
  W: 0xf4f0ea,
  S: 0xf2d6c2,
  s: 0xd9b49c,
  G: 0x2fa356,
  C: 0x17171b,
  c: 0x34343c,
  J: 0x3d2c25,
  j: 0x58402f,
  d: 0x2a1d19,
  B: 0x1c1a1d,
  b: 0x46424a,
  g: 0x2b2a2e,
  P: 0x34323a,
  p: 0x4b4854,
  q: 0x25232a,
  Q: 0x1a191e,
  O: 0x141214,
  o: 0x4a464d,
  M: 0x0e0e11,
  m: 0x2a2a30
};

const LEGS = {
  stand: { y: 35, rows: [
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qQqPpPPPPP..........",
    "...........qqQqPpPPPPPP.........",
    "...........qqQqPPpPPPPP.........",
    "...........qqQqPPpPPPPP.........",
    "...........qqQqPPpPPPPP.........",
    "...........qqQqPPpPPPPP.........",
    "...........qqQqPPPpPPPP.........",
    "..........qqqQqPPPpPPPPP........",
    "..........qqqqqPPPPPPPPP........",
    "..........qqqqqPPPPPPPPP........",
    "...........qqqqqPPPPPPP.........",
    "...........OOOOOOOOOOOoooo......",
    "...........OOOOOOOOOOOOOOO......",
    "...........OOOOOOOOOOOOOOO......",
    "...........OOOOOOOOOOOOOOO......"
  ] },
  a: { y: 35, rows: [
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "...........qqqqPPPPPPPP.........",
    "...........qqqqPPPPPPPP.........",
    "...........qqqqPPPPPPPP.........",
    "..........qqqQqPpPPPPPPP........",
    "..........qqqQqPPpPPPPPP........",
    "..........qqQqqPPpPPPPPPP.......",
    ".........qqqQqqqPPpPPPPPP.......",
    ".........qqQqqqqPPPpPPPPP.......",
    "........qqqQqqqqPPPPpPPPPP......",
    "........qqqqqqqqqPPPpPPPPP......",
    "........qqqqqqqqqPPPPpPPPPP.....",
    ".........qqqqqqqq.PPPPPPPPP.....",
    ".........OOOOOOoooPPPPPPPPP.....",
    ".........OOOOOOOOOPPPPPPPP......",
    ".........OOOOOOOOOOOOOOOOoooo...",
    ".........OOOOOOOOOOOOOOOOOOOO...",
    "...................OOOOOOOOOO...",
    "...................OOOOOOOOOO..."
  ] },
  b: { y: 35, rows: [
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqPPPPPPPP..........",
    "............qqPPPPPPPP..........",
    "............qPPPPPPPPP..........",
    "............qPPPpPPPPP..........",
    "............PPPpPPPPPPq.........",
    "............PPPpPPPPPPq.........",
    "...........PPPpPPPPPPqqq........",
    "...........PPPpPPPPPPqqqq.......",
    "..........PPPpPPPPPPqqqqq.......",
    "..........PPPPPPPPPPQqqqqq......",
    "..........PPPPPPPPPqqQqqqqq.....",
    "...........PPPPPPPPqqqqqqqq.....",
    "...........OOOOOOooooqqqqqq.....",
    "...........OOOOOOOOOOqqqqq......",
    "...........OOOOOOOOOOOOOOoooo...",
    "...........OOOOOOOOOOOOOOOOOO...",
    "...................OOOOOOOOOO...",
    "...................OOOOOOOOOO..."
  ] },
  pass: { y: 35, rows: [
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qQqPpPPPPP..........",
    "............qqQPpPPPPP..........",
    "............qqqPpPPPPP..........",
    ".............qqPpPPPPP..........",
    ".............qqPPpPPPP..........",
    ".............qqPPpPPPP..........",
    ".............qqPPpPPPP..........",
    "..............PPPpPPPPPo........",
    "..............PPPPPPPPPO........",
    "..............PPPPPPPPPO........",
    "..............OPPPPPPPOO........",
    "...............OOOOOOoooo.......",
    "...............OOOOOOOOOO.......",
    "...............OOOOOOOOOO.......",
    "...............OOOOOOOOOO......."
  ] },
  jump: { y: 35, rows: [
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPPP.........",
    "...........qqqqPPPPPPPPP........",
    "...........qqqqPPPPPPPPP........",
    "...........qqQqPpPPPPPPP........",
    "...........qqQqPPpPPPPPPP.......",
    "..........qqqQqPPPppPPPPPP......",
    "..........qqQqqqPPPPpPPPPP......",
    "..........qqQqqqqPPPPpPPPPP.....",
    ".........qqqQqqqqPPPPPPPPPP.....",
    ".........qqqqqqqqPPPPPPPPPP.....",
    ".........qqqqqqqqqPPPPPPPP......",
    "..........qqqqqqq..OOOOOOoooo...",
    "..........OOOOOOoooOOOOOOOOOO...",
    "..........OOOOOOOOOOOOOOOOOOO...",
    "..........OOOOOOOOOOOOOOOOOOO...",
    "..........OOOOOOOOOO............"
  ] },
  fall: { y: 35, rows: [
    "............qqqPPPPPPP..........",
    "............qqqPPPPPPP..........",
    "...........qqqqPPPPPPPP.........",
    "...........qqqqPPPPPPPP.........",
    "...........qqqqPPPPPPPPP........",
    "..........qqqQqPpPPPPPPP........",
    "..........qqqQqPPpPPPPPP........",
    "..........qqQqqPPPpPPPPPP.......",
    ".........qqqQqqqPPpPPPPPP.......",
    ".........qqqQqqqPPPpPPPPPP......",
    ".........qqQqqqqqPPPpPPPPP......",
    "........qqqQqqqqqPPPpPPPPPP.....",
    "........qqQqqqqqqPPPPpPPPPP.....",
    ".......qqqQqqqqqq.PPPPpPPPPP....",
    ".......qqqqqqqqq..PPPPPPPPPP....",
    ".......qqqqqqqqq...PPPPPPPPP....",
    "........qqqqqqqq...PPPPPPPP.....",
    "........OOOOOOoooo..OOOOOOoooo..",
    "........OOOOOOOOOO..OOOOOOOOOO..",
    "........OOOOOOOOOO..OOOOOOOOOO..",
    "........OOOOOOOOOO..OOOOOOOOOO.."
  ] }
};

const FRONT_ARM = {
  down: { y: 21, rows: [
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJ..............",
    "..............JJJJJ.............",
    "..............JJJJJ.............",
    "..............JJJJJ.............",
    "...............BBBBB............",
    "...............BbbBB............",
    "...............BBBBB............",
    "...............BBBBB............",
    "...............BBBBB............"
  ] },
  fwd: { y: 21, rows: [
    "..............JJJJ..............",
    "..............JJJJJ.............",
    "..............JJJJJJ............",
    "..............JJJJJJ............",
    "...............JJJJJJ...........",
    "................JJJJJJ..........",
    "................JJJJJJJ.........",
    ".................JJJJJJJ........",
    "..................JJJJJJ........",
    "...................JJJJJJ.......",
    "....................JBBBBB......",
    "....................JBbbBB......",
    ".....................BBBBB......",
    ".....................BBBBB......",
    ".....................BBBBB......"
  ] },
  back: { y: 21, rows: [
    "..............JJJJ..............",
    "..............JJJJ..............",
    ".............JJJJJ..............",
    "............JJJJJJ..............",
    "............JJJJJJ..............",
    "............JJJJJ...............",
    "...........JJJJJ................",
    "..........JJJJJJ................",
    "..........JJJJJJ................",
    "..........JJJJJ.................",
    ".........JJJJJ..................",
    ".........BBBBB..................",
    ".........BbbBB..................",
    ".........BBBBB..................",
    ".........BBBBB..................",
    ".........BBBBB.................."
  ] },
  up: { y: 19, rows: [
    "......................JJJJ......",
    "....................JJBBBBB.....",
    "..............JJJJJJJJBbbBB.....",
    "..............JJJJJJJJBBBBB.....",
    "..............JJJJJJJJBBBBB.....",
    "..............JJJJJJJJBBBBB.....",
    "................JJJJJJ.........."
  ] }
};

const BACK_ARM = {
  down: { y: 21, rows: [
    "..............dddd..............",
    "..............dddd..............",
    "..............dddd..............",
    "..............dddd..............",
    "..............dddd..............",
    "..............dddd..............",
    "..............dddd..............",
    "..............dddd..............",
    "..............dddd..............",
    "..............ddddd.............",
    "..............ddddd.............",
    "..............ddddd.............",
    "...............ggggg............",
    "...............ggggg............",
    "...............ggggg............",
    "...............ggggg............",
    "...............ggggg............"
  ] },
  fwd: { y: 21, rows: [
    "..............dddd..............",
    "..............ddddd.............",
    "..............dddddd............",
    "..............dddddd............",
    "...............dddddd...........",
    "................dddddd..........",
    "................ddddddd.........",
    ".................ddddddd........",
    "..................dddddd........",
    "...................dddddd.......",
    "....................dggggg......",
    "....................dggggg......",
    ".....................ggggg......",
    ".....................ggggg......",
    ".....................ggggg......"
  ] },
  back: { y: 21, rows: [
    "..............dddd..............",
    "..............dddd..............",
    ".............ddddd..............",
    "............dddddd..............",
    "............dddddd..............",
    "............ddddd...............",
    "...........ddddd................",
    "..........dddddd................",
    "..........dddddd................",
    "..........ddddd.................",
    ".........ddddd..................",
    ".........ggggg..................",
    ".........ggggg..................",
    ".........ggggg..................",
    ".........ggggg..................",
    ".........ggggg.................."
  ] },
  up: { y: 19, rows: [
    "......................dddd......",
    "....................ddggggg.....",
    "..............ddddddddggggg.....",
    "..............ddddddddggggg.....",
    "..............ddddddddggggg.....",
    "..............ddddddddggggg.....",
    "................dddddd.........."
  ] }
};

const TORSO = { y: 20, rows: [
    ".............CCCCCCCC...........",
    "...........JJCCCCCCCCJj.........",
    "...........jjCCCCCCCCdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjdddddddddj.........",
    "...........jjJJdddddJdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjJJJJJJJJdj.........",
    "...........jjJJJJJJJJdj.........",
    "..........dddddddddddddd........",
    "..........dddddddddddddd........",
    "..........dddddddddddddd........"
  ] };

// clave: hood(0/1) + mask(0/1)
const HEAD = {
  "00": { y: 2, rows: [
    "............HHHHHHH.............",
    "..........HHHHHHHHHHH...........",
    ".........HHHHHHHHHHHHH..........",
    "........HHHHHHHHHHHHHHH.........",
    ".......HHHHHHHHHHHHHHHHHHH......",
    ".......HHHHHHHHHHHHHHHHHHH......",
    ".......HHHHHHHHHHHHHHHHWWS......",
    ".......HHHHHHHHSSHHHWWSSWS......",
    ".......HHHHHHHHSSWWSSWSSSS......",
    "........HHHHHHHSSSWSSWGSSS......",
    ".......HHHHHHHHHsSSSSGGSSSS.....",
    ".......HHHHHHHHHsSSSSSSSSS......",
    ".......HHHHHHHHHSSSSSSSSSS......",
    ".......HHHHHHHHHSSSSSSssSS......",
    ".......HHHHHHWWWSSSSSSSSSS......",
    ".......WWWHHHWW.SSSSSSSSS.......",
    ".......WWCWWWCWsssSSSSS.........",
    ".......CWCWWCCCsssss............",
    "......CCCCCWCCCsssssC...........",
    "......CCCCCCCCCsssssC...........",
    "......CCCCCCCCCCCCCCC...........",
    ".......CCCCCCCCC................",
    ".........CCCCC.................."
  ] },
  "01": { y: 2, rows: [
    "............HHHHHHH.............",
    "..........HHHHHHHHHHH...........",
    ".........HHHHHHHHHHHHH..........",
    "........HHHHHHHHHHHHHHH.........",
    ".......HHHHHHHHHHHHHHHHHHH......",
    ".......HHHHHHHHHHHHHHHHHHH......",
    ".......HHHHHHHHHHHHHHHHWWS......",
    ".......HHHHHHHHSSHHHWWSSWS......",
    ".......HHHHHHHHSSWWSSWSSSS......",
    "........HHHHHHHSSSWSSWGSSS......",
    ".......HHHHHHHHMMSSSSGGSSSS.....",
    ".......HHHHHHHHHsMMMMMMMMMM.....",
    ".......HHHHHHHHHSSmmmmmmmm......",
    ".......HHHHHHHHHSSMMMMMMMM......",
    ".......HHHHHHWWWSSMMMMMMMM......",
    ".......WWWHHHWW.SSMMMMMMMM......",
    ".......WWCWWWCWsssSMMMMM........",
    ".......CWCWWCCCsssss............",
    "......CCCCCWCCCsssssC...........",
    "......CCCCCCCCCsssssC...........",
    "......CCCCCCCCCCCCCCC...........",
    ".......CCCCCCCCC................",
    ".........CCCCC.................."
  ] },
  "10": { y: 1, rows: [
    "............CCCCCCC.............",
    "..........CCCCCCCCCCC...........",
    "........CCCCCCCCCCCCCCC.........",
    ".......CCCCCCCCCCCCCCCCC........",
    "......CCCCCCCCCCCCCcccccC.......",
    "......CCCCCCCCCCCHHHHHHHHH......",
    ".....CCCCCCCCCCCCHHHHHHHHH......",
    ".....CCCCCCCCCCCcHHHHHHWWS......",
    ".....CCCCCCCCCCCcHHHWWSSWS......",
    ".....CCCCCCCCCCCcWWSSWSSSS......",
    ".....CCCCCCCCCCCcSWSSWGSSS......",
    "......CCCCCCCCCCcSSSSGGSSSS.....",
    "......CCCCCCCCCCcSSSSSSSSS......",
    ".......CCCCCCCCCcSSSSSSSSS......",
    "........CCCCCCCCcSSSSSssSS......",
    "..........CCCCCCcSSSSSSSSS......",
    ".........CCCCCCCCcSSSSSSS.......",
    ".........CCCCCCCCCCSSSSS........",
    ".........CCCCCCCCCCCCCC.........",
    ".........CCCCCCCCCCCCCC.........",
    ".........CCCCCCCCCCCCCC.........",
    ".........CCCCCCCCCCCCCC........."
  ] },
  "11": { y: 1, rows: [
    "............CCCCCCC.............",
    "..........CCCCCCCCCCC...........",
    "........CCCCCCCCCCCCCCC.........",
    ".......CCCCCCCCCCCCCCCCC........",
    "......CCCCCCCCCCCCCcccccC.......",
    "......CCCCCCCCCCCHHHHHHHHH......",
    ".....CCCCCCCCCCCCHHHHHHHHH......",
    ".....CCCCCCCCCCCcHHHHHHWWS......",
    ".....CCCCCCCCCCCcHHHWWSSWS......",
    ".....CCCCCCCCCCCcWWSSWSSSS......",
    ".....CCCCCCCCCCCcSWSSWGSSS......",
    "......CCCCCCCCCMMSSSSGGSSSS.....",
    "......CCCCCCCCCCcMMMMMMMMMM.....",
    ".......CCCCCCCCCcSmmmmmmmm......",
    "........CCCCCCCCcSMMMMMMMM......",
    "..........CCCCCCcSMMMMMMMM......",
    ".........CCCCCCCCcMMMMMMMM......",
    ".........CCCCCCCCCCMMMMM........",
    ".........CCCCCCCCCCCCCC.........",
    ".........CCCCCCCCCCCCCC.........",
    ".........CCCCCCCCCCCCCC.........",
    ".........CCCCCCCCCCCCCC........."
  ] }
};

// [piernas, brazo frontal, brazo trasero, bajar torso/cabeza 1px]
const FRAMES = {
  idle_0: ["stand", "down", null, 0],
  idle_1: ["stand", "down", null, 1],
  walk_0: ["a", "fwd", "back", 1],
  walk_1: ["pass", "down", "down", 0],
  walk_2: ["b", "back", "fwd", 1],
  walk_3: ["pass", "down", "down", 0],
  jump_0: ["jump", "up", "back", 0],
  jump_1: ["jump", "up", "back", 0],
  fall_0: ["fall", "up", "back", 0],
  fall_1: ["fall", "up", "back", 1]
};

const W = 32, H = 56;

function stamp(grid, layer, dy = 0) {
  layer.rows.forEach((row, i) => {
    const y = layer.y + i + dy;
    if (y < 0 || y >= H) return;
    for (let x = 0; x < W; x++) {
      if (row[x] !== ".") grid[y][x] = row[x];
    }
  });
}

function buildGrid(frame, variant) {
  const [legs, front, back, dy] = FRAMES[frame];
  const grid = Array.from({ length: H }, () => Array(W).fill("."));

  if (back) stamp(grid, BACK_ARM[back], dy);
  stamp(grid, LEGS[legs]);
  stamp(grid, TORSO, dy);
  stamp(grid, FRONT_ARM[front], dy);
  stamp(grid, HEAD[variant], dy);

  const out = grid.map(r => [...r]);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (grid[y][x] !== ".") continue;
      const near = [[1,0],[-1,0],[0,1],[0,-1]].some(([dx, dy2]) => {
        const row = grid[y + dy2];
        return row && row[x + dx] !== undefined && row[x + dx] !== ".";
      });
      if (near) out[y][x] = "K";
    }
  }
  return out;
}

export function heroVariant(hood, mask) {
  return `${hood ? 1 : 0}${mask ? 1 : 0}`;
}

export function createHeroTextures(scene) {
  for (const variant of Object.keys(HEAD)) {
    for (const frame of Object.keys(FRAMES)) {
      const key = `hero_${variant}_${frame}`;
      if (scene.textures.exists(key)) continue;

      const grid = buildGrid(frame, variant);
      const g = scene.make.graphics({ x: 0, y: 0, add: false });

      grid.forEach((row, y) => {
        row.forEach((ch, x) => {
          if (ch === ".") return;
          g.fillStyle(ch === "K" ? 0x1a1618 : PAL[ch]);
          g.fillRect(x, y, 1, 1);
        });
      });

      g.generateTexture(key, W, H);
      g.destroy();
    }
  }
}

export function createHeroAnimations(scene) {
  for (const variant of Object.keys(HEAD)) {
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
    make("idle", ["idle_0", "idle_1"], 3, -1);
    make("walk", ["walk_0", "walk_1", "walk_2", "walk_3"], 9, -1);
    make("jump", ["jump_0", "jump_1"], 6, 0);
    make("fall", ["fall_0", "fall_1"], 5, -1);
  }
    }
