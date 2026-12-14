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
  stand: { x: 10, y: 35, rows: [
    "..qqqPPPPPPP....",
    "..qqqPPPPPPP....",
    "..qqqPPPPPPP....",
    "..qqqPPPPPPP....",
    "..qqqPPPPPPP....",
    "..qQqPpPPPPP....",
    ".qqQqPpPPPPPP...",
    ".qqQqPPpPPPPP...",
    ".qqQqPPpPPPPP...",
    ".qqQqPPpPPPPP...",
    ".qqQqPPpPPPPP...",
    ".qqQqPPPpPPPP...",
    "qqqqqPPPPPPPPP..",
    "qqqqqPPPPPPPPP..",
    "qqqqqPPPPPPPPP..",
    ".qqqqqPPPPPPP...",
    ".OOOOOOOOOOOoooo",
    ".OOOOOOOOOOOOOOO",
    ".OOOOOOOOOOOOOOO",
    ".OOOOOOOOOOOOOOO"
  ] },
  a: { x: 8, y: 35, rows: [
    "....qqqPPPPPPP.......",
    "....qqqPPPPPPP.......",
    "...qqqqPPPPPPPP......",
    "...qqqqPPPPPPPP......",
    "...qqqqPPPPPPPP......",
    "..qqqQqPpPPPPPPP.....",
    "..qqqQqPPpPPPPPP.....",
    "..qqQqqPPpPPPPPPP....",
    ".qqqQqqqPPpPPPPPP....",
    ".qqQqqqqPPPpPPPPP....",
    "qqqqqqqqPPPPpPPPPP...",
    "qqqqqqqqqPPPpPPPPP...",
    "qqqqqqqqqPPPPPPPPPP..",
    ".qqqqqqqq.PPPPPPPPP..",
    ".OOOOOOoooPPPPPPPPP..",
    ".OOOOOOOOOPPPPPPPP...",
    ".OOOOOOOOOOOOOOOOoooo",
    ".OOOOOOOOOOOOOOOOOOOO",
    "...........OOOOOOOOOO",
    "...........OOOOOOOOOO"
  ] },
  b: { x: 10, y: 35, rows: [
    "..qqqPPPPPPP.......",
    "..qqqPPPPPPP.......",
    "..qqPPPPPPPP.......",
    "..qqPPPPPPPP.......",
    "..qPPPPPPPPP.......",
    "..qPPPpPPPPP.......",
    "..PPPpPPPPPPq......",
    "..PPPpPPPPPPq......",
    ".PPPpPPPPPPqqq.....",
    ".PPPpPPPPPPqqqq....",
    "PPPPPPPPPPqqqqq....",
    "PPPPPPPPPPQqqqqq...",
    "PPPPPPPPPqqqqqqqq..",
    ".PPPPPPPPqqqqqqqq..",
    ".OOOOOOooooqqqqqq..",
    ".OOOOOOOOOOqqqqq...",
    ".OOOOOOOOOOOOOOoooo",
    ".OOOOOOOOOOOOOOOOOO",
    ".........OOOOOOOOOO",
    ".........OOOOOOOOOO"
  ] },
  pass: { x: 12, y: 35, rows: [
    "qqqPPPPPPP...",
    "qqqPPPPPPP...",
    "qqqPPPPPPP...",
    "qqqPPPPPPP...",
    "qqqPPPPPPP...",
    "qQqPpPPPPP...",
    "qqQPpPPPPP...",
    "qqqPpPPPPP...",
    ".qqPpPPPPP...",
    ".qqPPpPPPP...",
    ".qqPPpPPPP...",
    ".qqPPpPPPP...",
    "..PPPPPPPPPo.",
    "..PPPPPPPPPO.",
    "..PPPPPPPPPO.",
    "..OPPPPPPPOO.",
    "...OOOOOOoooo",
    "...OOOOOOOOOO",
    "...OOOOOOOOOO",
    "...OOOOOOOOOO"
  ] },
  run0: { x: 6, y: 35, rows: [
    "......qqqPPPPPPP.........",
    ".....qqqqPPPPPPPP........",
    ".....qqqqPPPPPPPP........",
    "....qqqqqPPPPPPPPP.......",
    "...qqqqqqPPPPPPPPP.......",
    "..qqqqqQqPpPPPPPPPP......",
    "..qqqqQqqPPpPPPPPPP......",
    ".qqqQQqqqqPPpPPPPPPP.....",
    "qqqqqqqqqqPPPpPPPPPP.....",
    "qqqqqqqqqqqPPPpPPPPPP....",
    "qqqqqqqqqq.PPPPpPPPPP....",
    ".qqqqqqqq...PPPPpPPPPP...",
    ".OOOOOOoooo.PPPPPPPPPPP..",
    ".OOOOOOOOOO..PPPPPPPPPP..",
    ".OOOOOOOOOO..PPPPPPPPPP..",
    ".OOOOOOOOOO...PPPPPPPP...",
    "..............POOOOOOoooo",
    "...............OOOOOOOOOO",
    "...............OOOOOOOOOO",
    "...............OOOOOOOOOO"
  ] },
  run1: { x: 9, y: 35, rows: [
    "...qqqPPPPPPP......",
    "...qqqPPPPPPP......",
    "...qqqPPPPPPPP.....",
    "...qqqPPPPPPPP.....",
    "...qqqPPPPPPPPq....",
    "...qqqPpPPPPPPq....",
    "....qqPPpPPPPPP....",
    "..qqqqPPpPPPPPP....",
    ".qqqqqqPPpPPPPP....",
    "qqqqqqqPPpPPPPP....",
    "qqqqqqqPPPpPPPPP...",
    "qqqqqqqPPPpPPPPP...",
    ".qqqqqqqPPPPPPPPP..",
    ".OOOOOOoPPPPPPPPP..",
    ".OOOOOOOPPPPPPPPP..",
    ".OOOOOOOPPPPPPPP...",
    ".OOOOOOOOOOOOOOoooo",
    ".........OOOOOOOOOO",
    ".........OOOOOOOOOO",
    ".........OOOOOOOOOO"
  ] },
  run2: { x: 12, y: 35, rows: [
    "qqqPPPPPP.......",
    "qqqPPPPPPPP.....",
    "qqqPPPPPPPPP....",
    "qqqPPPPPPPPPPP..",
    "qqqPPPPPPPPPPPPP",
    "qQqPPPPPPPPPPPPP",
    "qQqqPPPPPPPPPPPP",
    "qqQPPPPPPPPPPPPP",
    "qqPPPPPPPPPPPPPP",
    "qPPPPPPPPPPPPPPP",
    "qPPPPPPPPPPPPP..",
    "qPPPPPPPPPPP....",
    "qqPPPPPPPP......",
    "qqOOOOOOoooo....",
    "qqOOOOOOOOOO....",
    ".qOOOOOOOOOO....",
    ".OOOOOOOOOOO....",
    ".OOOOOOOOOO.....",
    ".OOOOOOOOOO.....",
    ".OOOOOOOOOO....."
  ] },
  run3: { x: 7, y: 35, rows: [
    ".....qqqPPPPPPP........",
    ".....qqPPPPPPPP........",
    ".....qPPPPPPPPP........",
    ".....PPPPPPPPPP........",
    "....PPPPPPPPPPP........",
    "...PPPPPppPPPPPq.......",
    "..PPPPPpPPPPPPPq.......",
    ".PPPpppPPPPPPPqqq......",
    "PPPPPPPPPPPPPqqqqq.....",
    "PPPPPPPPPPPPqqqqqqq....",
    "PPPPPPPPPPPqQQqqqqq....",
    ".PPPPPPPPPqqqqQqqqqq...",
    ".OOOOOOooooqqqqqqqqqq..",
    ".OOOOOOOOOOqqqqqqqqqq..",
    ".OOOOOOOOOOqqqqqqqqqq..",
    ".OOOOOOOOOO.qqqqqqqq...",
    "............qOOOOOOoooo",
    ".............OOOOOOOOOO",
    ".............OOOOOOOOOO",
    ".............OOOOOOOOOO"
  ] },
  run4: { x: 12, y: 35, rows: [
    "qqqPPPPPP.......",
    "qqqPPPPPPPP.....",
    "qqqPPPPPPPPP....",
    "qqqPPPPPPPPPPP..",
    "qqqPPPPPPPPPPPPP",
    "qQqPPPPPPPPPPPPP",
    "qqQqPPPPPPPPPPPP",
    "qqqPPPPPPPPPPPPP",
    ".PPPPPPPPPPPPPPP",
    "PPPPPPPPPPPPPPPP",
    "PPPPPPPPPPPPP...",
    "PPPPPPPPPPPP....",
    ".PPPPPPPPqqqq...",
    ".OOOOOOooooqq...",
    ".OOOOOOOOOOqq...",
    ".OOOOOOOOOOq....",
    ".OOOOOOOOOOoooo.",
    ".....OOOOOOOOOO.",
    ".....OOOOOOOOOO.",
    ".....OOOOOOOOOO."
  ] },
  run5: { x: 11, y: 35, rows: [
    ".qqqPPPPPPP....",
    ".qqqPPPPPPP....",
    ".qqqPPPPPPP....",
    ".qqqPPPPPPPqq..",
    ".qqqPPPPPPPqqqq",
    ".qqqPpPPPPPqqqq",
    "..qqPpPPPPPqqqq",
    "..qqPpPPPPPqqqq",
    ".qqqPpPPPPPqqqq",
    "qqqqPPpPPPPqqqq",
    "qqqqPPpPPPPqq..",
    "qqqqPPpPPPP....",
    ".qqPPPPPPPPP...",
    ".OOPPPPPPPPP...",
    ".OOPPPPPPPPP...",
    ".OOOPPPPPPP....",
    ".OOOOOOOOOoooo.",
    "....OOOOOOOOOO.",
    "....OOOOOOOOOO.",
    "....OOOOOOOOOO."
  ] },
  tuck: { x: 10, y: 35, rows: [
    "..qqqPPPPPP........",
    "..qqqPPPPPPPP......",
    "..qqqPPPPPPPPPP....",
    "..qqqPPPPPPPPPPPP..",
    "..qqqPPPPPPPPPPPPPP",
    "..qqqPPPPPPPPPPPPPP",
    "...qqqPPPPPPPPPPPPP",
    "....qqqqPPPPPPPPPPP",
    "..qqqqqPPPPPPPPPPPP",
    ".qqqqqPPPPPPPPPPPPP",
    "qqqqqqPPPPPPPPPPP..",
    "qqqqqqPPPPPPPPPP...",
    "qqqqqqqPPPPPPP.....",
    ".qqqqqqOOOOOOoooo..",
    ".OOOOOOOOOOOOOOOO..",
    ".OOOOOOOOOOOOOOOO..",
    ".OOOOOOOOOOOOOOOO..",
    ".OOOOOOOOOO........"
  ] },
  tuck2: { x: 9, y: 35, rows: [
    "...qqqPPPPPPP.......",
    "...qqqPPPPPPPPPPP...",
    "...qqqPPPPPPPPPPPPPP",
    "...qqqPPPPPPPPPPPPPP",
    "...qqqPPPPPPPPPPPPPP",
    "...qqqPPPPPPPPPPPPPP",
    "..qqqqqPPPPPPPPPPPPP",
    ".qqqqqPPPPPPPPPPPPPP",
    "qqqqqqPPPPPPPPPPPP..",
    "qqqqqqPPPPPPPPPP....",
    "qqqqqqqPPPPPPPP.....",
    ".qqqqqqOOOOOOoooo...",
    ".OOOOOOOOOOOOOOOO...",
    ".OOOOOOOOOOOOOOOO...",
    ".OOOOOOOOOOOOOOOO...",
    ".OOOOOOOOOO........."
  ] },
  fall: { x: 7, y: 35, rows: [
    ".....qqqPPPPPPP........",
    ".....qqqPPPPPPP........",
    "....qqqqPPPPPPPP.......",
    "....qqqqPPPPPPPP.......",
    "....qqqqPPPPPPPPP......",
    "...qqqQqPpPPPPPPP......",
    "...qqqQqPPpPPPPPP......",
    "...qqQqqPPPpPPPPPP.....",
    "..qqqQqqqPPpPPPPPP.....",
    "..qqqQqqqPPPpPPPPPP....",
    "..qqQqqqqqPPPpPPPPP....",
    ".qqqQqqqqqPPPpPPPPPP...",
    ".qqQqqqqqqPPPPpPPPPP...",
    "qqqqqqqqqq.PPPPPPPPPP..",
    "qqqqqqqqq..PPPPPPPPPP..",
    "qqqqqqqqq...PPPPPPPPP..",
    ".qqqqqqqq...PPPPPPPP...",
    ".OOOOOOoooo..OOOOOOoooo",
    ".OOOOOOOOOO..OOOOOOOOOO",
    ".OOOOOOOOOO..OOOOOOOOOO",
    ".OOOOOOOOOO..OOOOOOOOOO"
  ] },
  fall2: { x: 9, y: 35, rows: [
    "...qqqPPPPPP........",
    "...qqqPPPPPPP.......",
    "...qqqPPPPPPPP......",
    "...qqqPPPPPPPPP.....",
    "...qqqPPPPPPPPPP....",
    "...qqqPPPPPPPPPPPP..",
    "...qqqqPPPPPPPPPPP..",
    "....qqqqPPPPPPPPPP..",
    "...qqqqqqPPPPPPPPP..",
    "...qqqqqqqPPPPPPPP..",
    "..qqqqqqqqPPPPPPPP..",
    ".qqqqqqqqqPPPPPPP...",
    "qqqqqqqqqPPPPPPPPP..",
    "qqqqqqqqqPPPPPPPPP..",
    "qqqqqqqqqPPPPPPPPP..",
    ".qqqqqqq..PPPPPP....",
    ".OOOOOOoooOOOOOOoooo",
    ".OOOOOOOOOOOOOOOOOOO",
    ".OOOOOOOOOOOOOOOOOOO",
    ".OOOOOOOOOOOOOOOOOOO"
  ] },
  crouch: { x: 10, y: 37, rows: [
    "..qqqPPPPPP........",
    "..qqqPPPPPPPP......",
    "..qqqPPPPPPPPP.....",
    "..qqqPPPPPPPPPP....",
    "..qqqPPPPPPPPPPPP..",
    "..qqqPPPPPPPPPPPPPP",
    "...qqqPPPPPPPPPPPPP",
    "....qqqqPPPPPPPPPPP",
    "...qqqqqPPPPPPPPPPP",
    ".qqqqqqPPPPPPPPPPPP",
    "qqqqqqPPPPPPPPPPPPP",
    "qqqqqqPPPPPPPPPPP..",
    "qqqqqqPPPPPPPPPP...",
    ".qqqqqqPPPPPPP.....",
    ".OOOOOOOOOOOOoooo..",
    ".OOOOOOOOOOOOOOOO..",
    ".OOOOOOOOOOOOOOOO..",
    ".OOOOOOOOOOOOOOOO.."
  ] },
  crouch2: { x: 10, y: 36, rows: [
    "..qqqPPPPPP......",
    "..qqqPPPPPPP.....",
    "..qqqPPPPPPPPP...",
    "..qqqPPPPPPPPPP..",
    "..qqqPPPPPPPPPPPP",
    "..qqqPPPPPPPPPPPP",
    "...qqqPPPPPPPPPPP",
    "....qqqPPPPPPPPPP",
    "...qqqqqPPPPPPPPP",
    "..qqqqqPPPPPPPPPP",
    ".qqqqqqPPPPPPPP..",
    "qqqqqqPPPPPPPPP..",
    "qqqqqqPPPPPPPPP..",
    "qqqqqqPPPPPPPPP..",
    ".qqqqqqPPPPPP....",
    ".OOOOOOOOOOOOoooo",
    ".OOOOOOOOOOOOOOOO",
    ".OOOOOOOOOOOOOOOO",
    ".OOOOOOOOOOOOOOOO"
  ] },
  skid: { x: 12, y: 35, rows: [
    "qqqPPPPPPP.........",
    "qqqPPPPPPPP........",
    "qqqPPPPPPPP........",
    "qqqPPPPPPPPP.......",
    "qqqPPPPPPPPP.......",
    "qQqPpPPPPPPPP......",
    "qqQPPpPPPPPPP......",
    "qqQqPPpPPPPPPP.....",
    ".qqQPPPpPPPPPP.....",
    ".qqqQPPPpPPPPPP....",
    ".qqqqPPPPpPPPPP....",
    "..qqqQPPPPpPPPPP...",
    "..qqqqPPPPPPPPPPP..",
    "...qqqqPPPPPPPPPP..",
    "...qqqqPPPPPPPPPP..",
    "...qqqqqPPPPPPPP...",
    "....OOOOPOOOOOOoooo",
    "....OOOOOOOOOOOOOOO",
    "....OOOOOOOOOOOOOOO",
    "....OOOOOOOOOOOOOOO"
  ] }
};

const FRONT_ARM = {
  down: { x: 14, y: 21, rows: [
    "JJJJ..",
    "JJJJ..",
    "JJJJ..",
    "JJJJ..",
    "JJJJ..",
    "JJJJ..",
    "JJJJ..",
    "JJJJ..",
    "JJJJ..",
    "JJJJJ.",
    "JJJJJ.",
    "JJJJJ.",
    ".BBBBB",
    ".BbbBB",
    ".BBBBB",
    ".BBBBB",
    ".BBBBB"
  ] },
  fwd: { x: 14, y: 21, rows: [
    "JJJJ........",
    "JJJJJ.......",
    "JJJJJJ......",
    "JJJJJJ......",
    ".JJJJJJ.....",
    "..JJJJJJ....",
    "..JJJJJJJ...",
    "...JJJJJJJ..",
    "....JJJJJJ..",
    ".....JJJJJJ.",
    "......JBBBBB",
    "......JBbbBB",
    ".......BBBBB",
    ".......BBBBB",
    ".......BBBBB"
  ] },
  back: { x: 9, y: 21, rows: [
    ".....JJJJ",
    ".....JJJJ",
    "....JJJJJ",
    "...JJJJJJ",
    "...JJJJJJ",
    "...JJJJJ.",
    "..JJJJJ..",
    ".JJJJJJ..",
    ".JJJJJJ..",
    ".JJJJJ...",
    "JJJJJ....",
    "BBBBB....",
    "BbbBB....",
    "BBBBB....",
    "BBBBB....",
    "BBBBB...."
  ] },
  up: { x: 14, y: 19, rows: [
    "........JJJJ.",
    "......JJBBBBB",
    "JJJJJJJJBbbBB",
    "JJJJJJJJBBBBB",
    "JJJJJJJJBBBBB",
    "JJJJJJJJBBBBB",
    "..JJJJJJ....."
  ] },
  runF: { x: 14, y: 21, rows: [
    "JJJJ..........",
    "JJJJJ....JJJJ.",
    "JJJJJJ..JBBBBB",
    "JJJJJJJJJBbbBB",
    ".JJJJJJJJBBBBB",
    "..JJJJJJJBBBBB",
    "...JJJJJJBBBBB",
    "....JJJJJJ....",
    ".....JJJJ....."
  ] },
  runB: { x: 6, y: 21, rows: [
    "........JJJJ",
    ".......JJJJJ",
    "JJJJ..JJJJJJ",
    "BBBBBJJJJJJJ",
    "BbbBBJJJJJJ.",
    "BBBBBJJJJJ..",
    "BBBBBJJJJ...",
    "BBBBBJJJ....",
    "...JJJJ....."
  ] }
};

const BACK_ARM = {
  down: { x: 14, y: 21, rows: [
    "dddd..",
    "dddd..",
    "dddd..",
    "dddd..",
    "dddd..",
    "dddd..",
    "dddd..",
    "dddd..",
    "dddd..",
    "ddddd.",
    "ddddd.",
    "ddddd.",
    ".ggggg",
    ".ggggg",
    ".ggggg",
    ".ggggg",
    ".ggggg"
  ] },
  fwd: { x: 14, y: 21, rows: [
    "dddd........",
    "ddddd.......",
    "dddddd......",
    "dddddd......",
    ".dddddd.....",
    "..dddddd....",
    "..ddddddd...",
    "...ddddddd..",
    "....dddddd..",
    ".....dddddd.",
    "......dggggg",
    "......dggggg",
    ".......ggggg",
    ".......ggggg",
    ".......ggggg"
  ] },
  back: { x: 9, y: 21, rows: [
    ".....dddd",
    ".....dddd",
    "....ddddd",
    "...dddddd",
    "...dddddd",
    "...ddddd.",
    "..ddddd..",
    ".dddddd..",
    ".dddddd..",
    ".ddddd...",
    "ddddd....",
    "ggggg....",
    "ggggg....",
    "ggggg....",
    "ggggg....",
    "ggggg...."
  ] },
  up: { x: 14, y: 19, rows: [
    "........dddd.",
    "......ddggggg",
    "ddddddddggggg",
    "ddddddddggggg",
    "ddddddddggggg",
    "ddddddddggggg",
    "..dddddd....."
  ] },
  runF: { x: 14, y: 21, rows: [
    "dddd..........",
    "ddddd....dddd.",
    "dddddd..dggggg",
    "dddddddddggggg",
    ".ddddddddggggg",
    "..dddddddggggg",
    "...ddddddggggg",
    "....dddddd....",
    ".....dddd....."
  ] },
  runB: { x: 6, y: 21, rows: [
    "........dddd",
    ".......ddddd",
    "dddd..dddddd",
    "gggggddddddd",
    "gggggdddddd.",
    "gggggddddd..",
    "gggggdddd...",
    "gggggddd....",
    "...dddd....."
  ] }
};

const TORSO = { x: 10, y: 20, rows: [
    "...CCCCCCCC...",
    ".JJCCCCCCCCJj.",
    ".jjCCCCCCCCdj.",
    ".jjJJJJJJJJdj.",
    ".jjJJJJJJJJdj.",
    ".jjJJJJJJJJdj.",
    ".jjJJJJJJJJdj.",
    ".jjJJJJJJJJdj.",
    ".jjJJJJJJJJdj.",
    ".jjdddddddddj.",
    ".jjJJdddddJdj.",
    ".jjJJJJJJJJdj.",
    ".jjJJJJJJJJdj.",
    ".jjJJJJJJJJdj.",
    "dddddddddddddd",
    "dddddddddddddd",
    "dddddddddddddd"
  ] };

// clave: capucha(0/1) + mascara(0/1)
const HEAD = {
  "00": { x: 6, y: 2, rows: [
    "......HHHHHHH........",
    "....HHHHHHHHHHH......",
    "...HHHHHHHHHHHHH.....",
    "..HHHHHHHHHHHHHHH....",
    ".HHHHHHHHHHHHHHHHHHH.",
    ".HHHHHHHHHHHHHHHHHHH.",
    ".HHHHHHHHHHHHHHHHWWS.",
    ".HHHHHHHHSSHHHWWSSWS.",
    ".HHHHHHHHSSWWSSWSSSS.",
    "..HHHHHHHSSSWSSWGSSS.",
    ".HHHHHHHHHsSSSSGGSSSS",
    ".HHHHHHHHHsSSSSSSSSS.",
    ".HHHHHHHHHSSSSSSSSSS.",
    ".HHHHHHHHHSSSSSSssSS.",
    ".HHHHHHWWWSSSSSSSSSS.",
    ".WWWHHHWW.SSSSSSSSS..",
    ".WWCWWWCWsssSSSSS....",
    ".CWCWWCCCsssss.......",
    "CCCCCWCCCsssssC......",
    "CCCCCCCCCsssssC......",
    "CCCCCCCCCCCCCCC......",
    ".CCCCCCCCC...........",
    "...CCCCC............."
  ] },
  "01": { x: 6, y: 2, rows: [
    "......HHHHHHH........",
    "....HHHHHHHHHHH......",
    "...HHHHHHHHHHHHH.....",
    "..HHHHHHHHHHHHHHH....",
    ".HHHHHHHHHHHHHHHHHHH.",
    ".HHHHHHHHHHHHHHHHHHH.",
    ".HHHHHHHHHHHHHHHHWWS.",
    ".HHHHHHHHSSHHHWWSSWS.",
    ".HHHHHHHHSSWWSSWSSSS.",
    "..HHHHHHHSSSWSSWGSSS.",
    ".HHHHHHHHMMSSSSGGSSSS",
    ".HHHHHHHHHsMMMMMMMMMM",
    ".HHHHHHHHHSSmmmmmmmm.",
    ".HHHHHHHHHSSMMMMMMMM.",
    ".HHHHHHWWWSSMMMMMMMM.",
    ".WWWHHHWW.SSMMMMMMMM.",
    ".WWCWWWCWsssSMMMMM...",
    ".CWCWWCCCsssss.......",
    "CCCCCWCCCsssssC......",
    "CCCCCCCCCsssssC......",
    "CCCCCCCCCCCCCCC......",
    ".CCCCCCCCC...........",
    "...CCCCC............."
  ] },
  "10": { x: 5, y: 1, rows: [
    ".......CCCCCCC........",
    ".....CCCCCCCCCCC......",
    "...CCCCCCCCCCCCCCC....",
    "..CCCCCCCCCCCCCCCCC...",
    ".CCCCCCCCCCCCCcccccC..",
    ".CCCCCCCCCCCHHHHHHHHH.",
    "CCCCCCCCCCCCHHHHHHHHH.",
    "CCCCCCCCCCCcHHHHHHWWS.",
    "CCCCCCCCCCCcHHHWWSSWS.",
    "CCCCCCCCCCCcWWSSWSSSS.",
    "CCCCCCCCCCCcSWSSWGSSS.",
    ".CCCCCCCCCCcSSSSGGSSSS",
    ".CCCCCCCCCCcSSSSSSSSS.",
    "..CCCCCCCCCcSSSSSSSSS.",
    "...CCCCCCCCcSSSSSssSS.",
    ".....CCCCCCcSSSSSSSSS.",
    "....CCCCCCCCcSSSSSSS..",
    "....CCCCCCCCCCSSSSS...",
    "....CCCCCCCCCCCCCC....",
    "....CCCCCCCCCCCCCC....",
    "....CCCCCCCCCCCCCC....",
    "....CCCCCCCCCCCCCC...."
  ] },
  "11": { x: 5, y: 1, rows: [
    ".......CCCCCCC........",
    ".....CCCCCCCCCCC......",
    "...CCCCCCCCCCCCCCC....",
    "..CCCCCCCCCCCCCCCCC...",
    ".CCCCCCCCCCCCCcccccC..",
    ".CCCCCCCCCCCHHHHHHHHH.",
    "CCCCCCCCCCCCHHHHHHHHH.",
    "CCCCCCCCCCCcHHHHHHWWS.",
    "CCCCCCCCCCCcHHHWWSSWS.",
    "CCCCCCCCCCCcWWSSWSSSS.",
    "CCCCCCCCCCCcSWSSWGSSS.",
    ".CCCCCCCCCMMSSSSGGSSSS",
    ".CCCCCCCCCCcMMMMMMMMMM",
    "..CCCCCCCCCcSmmmmmmmm.",
    "...CCCCCCCCcSMMMMMMMM.",
    ".....CCCCCCcSMMMMMMMM.",
    "....CCCCCCCCcMMMMMMMM.",
    "....CCCCCCCCCCMMMMM...",
    "....CCCCCCCCCCCCCC....",
    "....CCCCCCCCCCCCCC....",
    "....CCCCCCCCCCCCCC....",
    "....CCCCCCCCCCCCCC...."
  ] }
};

// [piernas, brazo frontal, brazo trasero, bajar cuerpo, inclinar cabeza, inclinar torso]
const FRAMES = {
  idle_0: ["stand", "down", null, 0, 0, 0],
  idle_1: ["stand", "down", null, 1, 0, 0],
  walk_0: ["a", "fwd", "back", 1, 0, 0],
  walk_1: ["pass", "down", "down", 0, 0, 0],
  walk_2: ["b", "back", "fwd", 1, 0, 0],
  walk_3: ["pass", "down", "down", 0, 0, 0],
  run_0: ["run0", "runB", "runF", 0, 2, 1],
  run_1: ["run1", "back", "fwd", 1, 2, 1],
  run_2: ["run2", "down", "down", 0, 2, 1],
  run_3: ["run3", "runF", "runB", 0, 2, 1],
  run_4: ["run4", "fwd", "back", 1, 2, 1],
  run_5: ["run5", "down", "down", 0, 2, 1],
  jump_0: ["tuck", "up", "back", 0, 1, 1],
  jump_1: ["tuck2", "up", "back", -1, 1, 1],
  fall_0: ["fall2", "up", "back", 0, 1, 0],
  fall_1: ["fall", "up", "back", 1, 1, 0],
  land_0: ["crouch", "down", "down", 4, 1, 1],
  land_1: ["crouch2", "down", "down", 2, 1, 0],
  skid_0: ["skid", "fwd", "fwd", 0, -2, -1]
};

const W = 32, H = 56;

function stamp(grid, layer, dy = 0, dx = 0) {
  layer.rows.forEach((row, i) => {
    const y = layer.y + i + dy;
    if (y < 0 || y >= H) return;
    for (let i2 = 0; i2 < row.length; i2++) {
      const x = layer.x + i2 + dx;
      if (x < 0 || x >= W || row[i2] === ".") continue;
      grid[y][x] = row[i2];
    }
  });
}

function buildGrid(frame, variant) {
  const [legs, front, back, dy, dxHead, dxBody] = FRAMES[frame];
  const grid = Array.from({ length: H }, () => Array(W).fill("."));

  if (back) stamp(grid, BACK_ARM[back], dy, dxBody);
  stamp(grid, LEGS[legs]);
  stamp(grid, TORSO, dy, dxBody);
  stamp(grid, FRONT_ARM[front], dy, dxBody);
  stamp(grid, HEAD[variant], dy, dxHead);

  const out = grid.map(r => [...r]);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (grid[y][x] !== ".") continue;
      const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([ox, oy]) => {
        const row = grid[y + oy];
        return row && row[x + ox] !== undefined && row[x + ox] !== ".";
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
    make("run", ["run_0", "run_1", "run_2", "run_3", "run_4", "run_5"], 14, -1);
    make("jump", ["jump_0", "jump_1"], 8, 0);
    make("fall", ["fall_0", "fall_1"], 6, -1);
    make("land", ["land_0", "land_1"], 14, 0);
    make("skid", ["skid_0"], 1, -1);
  }
          }
