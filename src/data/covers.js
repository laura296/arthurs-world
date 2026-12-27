/**
 * Card art for everything without a painted cover: a little scene staged with
 * the same cast as the storybooks. Each sprite is [spec, x, y, width] in % of
 * the card; specs read like casting.js ('actor:mood:pose' or '#prop:tint').
 */
export const COVERS = {
  // Books
  'feelings-monster': ['muddle', ['#swirl:#ffb020', 20, 26, 26], ['#swirl:#46a5f0', 82, 30, 24], ['monsterRainbow:joy:up', 50, 56, 62]],
  'when-i-feel-big': ['golden', ['bear:joy:up', 50, 54, 66], ['#star', 18, 24, 20], ['#heart', 83, 28, 18]],
  'feelings-friends': ['peach', ['bunny:joy:wave', 30, 56, 46], ['kitten:happy:wave', 70, 60, 46], ['#hearts', 50, 18, 24]],
  'tortoise-hare': ['meadow', ['hare:cheeky:up', 71, 50, 48], ['tortoise:joy:up', 32, 60, 50]],
  'lion-mouse': ['savanna', ['lion:happy:hold', 44, 50, 70], ['mouse:joy:up', 80, 70, 30]],
  'boy-cried-wolf': ['meadow', ['wolf:cheeky:up', 76, 46, 42], ['shepherd:wow:up', 36, 54, 52], ['sheep', 72, 76, 30]],
  'ant-grasshopper': ['golden', ['grasshopper:joy:up', 34, 52, 52], ['ant:happy:wave', 73, 62, 42]],
  'fox-grapes': ['golden', ['#grapes', 72, 28, 42], ['fox:wow:up', 38, 60, 58]],
  'town-country-mouse': ['city', ['townMouse:happy:wave', 69, 56, 48], ['countryMouse:joy:wave', 31, 58, 48]],
  cinderella: ['night', ['#castle', 76, 32, 46], ['cinderellaBall:joy:wave', 38, 56, 62]],
  'snow-white': ['forest', ['snowWhite:happy:wave', 42, 54, 62], ['#apple', 82, 72, 26]],
  'winnie-the-pooh': ['forest', ['honeyBear:joy:up', 42, 54, 64], ['#honeyPot', 82, 72, 30], ['#bee', 82, 24, 20]],
  'captain-hook': ['sea', ['#ship', 78, 36, 44], ['hook:happy:wave', 38, 56, 62]],
  // Games
  'stack-bricks': ['peach', ['#block:#5ab4f0', 30, 72, 32], ['#block:#74c96a', 62, 72, 32], ['#block:#ffb020', 46, 44, 32], ['bear:joy:up', 80, 40, 36]],
  'odd-one-picks': ['pink', ['#apple', 28, 32, 34], ['#apple', 72, 32, 34], ['#apple', 28, 70, 34], ['#star', 72, 70, 40]],
  'shape-match': ['blue', ['#star', 30, 34, 38], ['#heart', 72, 36, 34], ['#gem', 50, 70, 38]],
  'counting-garden': ['meadow', ['#flower', 24, 60, 38], ['#flower:#a98bf5', 50, 52, 44], ['#flower:#ffb020', 77, 60, 38], ['#ladybird', 50, 84, 16]],
  'colour-sort': ['muddle', ['#jar:#f5614a', 24, 58, 34], ['#jar:#ffd23f', 50, 50, 38], ['#jar:#5aa9f5', 77, 58, 34]],
  'number-line': ['green', ['#count', 50, 34, 60], ['#frog', 30, 72, 34], ['#mushroom', 74, 72, 32]],
  'colouring-book': ['peach', ['#butterfly', 38, 44, 56], ['#flower', 78, 62, 36], ['#rainbow', 70, 22, 36]],
  'dot-art': ['pink', ['#ladybird', 40, 54, 56], ['#ring', 78, 26, 28], ['#confetti', 76, 72, 36]],
  'stamp-art': ['yellow', ['#paw', 30, 36, 38], ['#star', 70, 34, 38], ['#leaf', 34, 74, 32], ['#heart', 72, 74, 30]],
  xylophone: ['blue', ['#notes', 72, 28, 36], ['duck:joy:up', 40, 56, 58]],
  'drum-pad': ['red', ['#notes', 22, 26, 28], ['puppy:joy:up', 54, 54, 60]],
  'animal-sounds': ['meadow', ['sheep:joy', 30, 58, 46], ['piglet:joy:up', 70, 62, 44], ['duck:cheeky:up', 52, 34, 34]],
  'fairy-dust': ['night', ['pixie:joy:up', 46, 54, 62], ['#wand', 82, 32, 30], ['#sparkle', 18, 28, 26]],
  'honey-hunt': ['forest', ['#beeTree', 74, 44, 56], ['honeyBear:cheeky:up', 34, 62, 52], ['#bee', 30, 20, 20]],
  'inside-out-hub': ['muddle', ['monsterYellow:joy:up', 50, 40, 40], ['monsterBlue:sad:hold', 23, 64, 36], ['monsterRed:angry:cross', 77, 64, 36]],
  'control-panel-meltdown': ['yellow', ['monsterYellow:wow:up', 50, 54, 62], ['#gem', 18, 28, 22], ['#star', 82, 28, 22]],
  'anger-cool-down': ['red', ['monsterRed:angry:up', 48, 56, 62], ['#flame', 80, 26, 30], ['#snowflake', 18, 28, 24]],
  'alarm-avalanche': ['grey', ['monsterGrey:scared:hold', 50, 56, 60], ['#clock', 20, 30, 28], ['#clock', 82, 34, 24]],
  'chain-reaction-crisis': ['blue', ['monsterGreen:happy:wave', 32, 58, 46], ['monsterRed:angry:up', 70, 58, 46], ['#pop', 50, 22, 28]],
  'tortoise-hare-race': ['golden', ['#finish', 76, 40, 46], ['tortoise:joy:up', 38, 60, 58]],
  'mad-hatter-tea-party': ['pink', ['rabbit:wow:up', 40, 56, 58], ['#cake', 80, 70, 34], ['#hat', 80, 28, 28]],
  // Self-care
  'morning-routine': ['bedroom', ['#sun', 80, 24, 32], ['teddy:joy:up', 44, 56, 62]],
  'sparkle-teeth': ['blue', ['croc:joy:up', 46, 56, 64], ['#sparkle', 82, 26, 28]],
  'arthurs-lunchbox': ['kitchen', ['#carrot', 26, 34, 34], ['#cheese', 70, 30, 34], ['#apple', 36, 70, 36], ['#cake', 74, 70, 34]],
  'abc-adventure': ['golden', ['owl:wow:up', 40, 54, 58], ['#letter', 80, 34, 28], ['#flag', 82, 72, 28]],
};
