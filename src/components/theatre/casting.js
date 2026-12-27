/**
 * The casting sheet: turns a story hotspot (`lion-laugh`) into who or what
 * should be standing there. Stories keep describing *what happens*; this file
 * decides how it looks.
 *
 * `stage` lists a backdrop per page. `cast` maps id fragments, first match wins,
 * to 'actorName[:mood[:pose]]' or '#propName[:tint]'.
 */
const COMMON = [
  [/hidden-(star|light|sun)|^star|stars?-/, '#star'], [/rainbow/, '#rainbow'], [/rain-?cloud/, '#rainCloud'],
  [/hearts/, '#hearts'], [/heart|hidden-hug/, '#heart'], [/sparkle|impact/, '#sparkle'], [/^sun|sunshine|sunset/, '#sun'], [/moon/, '#moon'], [/zzz/, '#zzz'],
  [/thought-bubble|feeling-cloud/, '#thought'], [/clouds?$/, '#cloud'],
  [/butterfly/, '#butterfly'], [/dragonfly/, '#dragonfly'], [/firefly/, '#lantern'], [/snail/, '#snail'], [/ladybird|bug/, '#ladybird'], [/frog/, '#frog'],
  [/snowflake\d/, '#snowflake'], [/snow$|snowflakes/, '#snow'], [/bare-tree/, '#bareTree'], [/dark-trees/, '#darkTrees'],
  [/tree|trees/, '#tree'], [/flower-1|^flower$|daisy/, '#flower'], [/flower-2/, '#flower:#a98bf5'], [/flowers|garden/, '#flowers'], [/grass/, '#wheat'], [/leaf/, '#leaf'], [/mushroom/, '#mushroom'],
  [/music-note/, '#notes'], [/dust/, '#dust'], [/trophy/, '#trophy'], [/confetti/, '#confetti'], [/path/, '#path'], [/tear/, '#tear'], [/bird/, '#bird'],
];

export const THEATRE = {
  'ant-grasshopper': {
    stage: ['meadow', 'golden', 'meadow', 'golden', 'snow', 'snow', 'cosy', 'cosy'],
    cast: [
      [/anthill/, '#anthill'], [/crumb/, '#crumb'], [/food/, '#feast'], [/berry/, '#berry'], [/seed/, '#seed'], [/door/, '#door'], [/empty-tummy/, null],
      [/friends/, ['ant:joy:up', 'grasshopper:joy:up']], [/ant-kind/, 'ant:happy:wave'], [/ant-carry|ant-busy|^ant/, 'ant:happy:hold'],
      [/hopper-cold/, 'grasshopper:sad:cross'], [/hopper-grateful/, 'grasshopper:joy:hold'], [/hopper-ask/, 'grasshopper:cheeky:wave'], [/hopper/, 'grasshopper:joy:up'],
    ],
  },
  'boy-cried-wolf': {
    stage: ['meadow', 'meadow', 'golden', 'meadow', 'golden', 'dusk', 'dusk', 'meadow'],
    cast: [
      [/wolf-text/, '#wolfCry'], [/angry-villager1/, 'villager2:angry:cross'], [/angry-villager2/, 'villager1:angry:cross'], [/cross-mark/, '#wow'],
      [/villager1/, 'villager1:wow:up'], [/villager2/, 'villager2:wow:up'], [/villager3/, 'villager3:wow:up'],
      [/boy-(laugh|giggle)/, 'shepherd:cheeky:hold'], [/boy-(shout|again)/, 'shepherd:wow:up'], [/boy-scared/, 'shepherd:scared:up'], [/boy-(alone|sorry)/, 'shepherd:sad:hold'], [/boy/, 'shepherd:happy:wave'],
      [/sheep-group/, ['sheep', 'sheep:joy']], [/sheep-scared|scared-sheep/, 'sheep:scared'], [/sheep2/, 'sheep:joy'], [/sheep/, 'sheep'],
      [/wolf-running/, 'wolf:scared:up'], [/wolf/, 'wolf:cheeky:up'], [/farmer/, 'farmer:angry:up'],
    ],
  },
  'fox-grapes': {
    stage: ['forest', 'golden', 'golden', 'meadow', 'golden', 'dusk', 'forest', 'meadow'],
    cast: [
      [/^vine/, null], [/grapes/, '#grapes'], [/thought-bubble/, '#thoughtGrapes'], [/hmph/, '#hmph'], [/sweat/, '#tear'], [/paws/, null], [/bird-watch/, '#robin'],
      [/fox-look/, 'fox:wow:hold'], [/fox-(jump|try|big)/, 'fox:wow:up'], [/fox-(grumpy|walk)/, 'fox:angry:cross'], [/fox-think/, 'fox:shy:hold'], [/fox/, 'fox:happy:wave'],
    ],
  },
  'lion-mouse': {
    stage: ['savanna', 'savanna', 'golden', 'meadow', 'forest', 'meadow', 'forest', 'savanna'],
    cast: [
      [/net-breaking/, '#tornNet'], [/net/, '#net'], [/tree-post/, '#tree'], [/roar/, '#roar'], [/ha-ha/, '#haha'], [/sound-waves/, '#ring'], [/nibble/, '#crumb'], [/paw/, '#paw'],
      [/lion-angry/, 'lion:angry:up'], [/lion-hold/, 'lion:cheeky:hold'], [/lion-laugh/, 'lion:joy:hold'], [/lion-trapped/, 'lion:sad:down'], [/lion-hopeful/, 'lion:happy:down'], [/lion-happy/, 'lion:joy:up'], [/lion/, 'lion:sleep:hold'],
      [/mouse-(beg|tiny)/, 'mouse:scared:hold'], [/mouse-chew/, 'mouse:cheeky:hold'], [/mouse/, 'mouse:joy:up'],
    ],
  },
  'tortoise-hare': {
    stage: ['meadow', 'golden', 'meadow', 'golden', 'meadow', 'forest', 'golden', 'meadow'],
    cast: [
      [/signpost/, '#signpost'], [/start-line/, '#startLine'], [/finish-line/, '#finish'], [/exclamation/, '#wow'], [/shh/, '#shh'], [/cheer-bird/, '#robin'],
      [/hare-(sleep|still)/, 'hare:sleep:hold'], [/hare-laugh/, 'hare:joy:hold'], [/hare-run/, 'hare:cheeky:up'], [/hare-panic/, 'hare:scared:up'], [/hare-sad/, 'hare:sad:hold'], [/hare/, 'hare:cheeky:wave'],
      [/tortoise-(winner|close)/, 'tortoise:joy:up'], [/tortoise-sneak/, 'tortoise:shy:hold'], [/tortoise-brave/, 'tortoise:happy:wave'], [/tortoise/, 'tortoise:happy:down'],
    ],
  },
  'town-country-mouse': {
    stage: ['meadow', 'golden', 'cosy', 'city', 'palace', 'palace', 'cottage', 'golden'],
    cast: [
      [/both-mice|mice-hiding/, ['countryMouse:scared:hold', 'townMouse:scared:hold']], [/mouse-run1/, 'countryMouse:scared:up'], [/mouse-run2/, 'townMouse:scared:up'],
      [/country-mouse-wow/, 'countryMouse:wow:up'], [/country-mouse-(home|proud)/, 'countryMouse:joy:up'], [/country-mouse/, 'countryMouse:happy:wave'], [/town-mouse-frown/, 'townMouse:angry:cross'], [/town-mouse/, 'townMouse:happy:wave'],
      [/hole|crack/, '#hole'], [/wheat/, '#wheat'], [/suitcase/, '#suitcase'], [/seeds/, '#seed'], [/berries/, '#berry'], [/buildings/, null], [/car$/, '#car'], [/street-light/, '#lamp'],
      [/cheese/, '#cheese'], [/cake/, '#cake'], [/chocolate/, '#chocolate'], [/cat-shadow/, 'cat:cheeky:up'], [/^cat/, 'cat:cheeky:up'], [/meow/, '#meow'], [/shaking/, null],
    ],
  },
  'feelings-monster': {
    stage: ['muddle', 'yellow', 'blue', 'red', 'grey', 'green', 'pink', 'peach'],
    cast: [
      [/swirl-1/, '#swirl:#ffb020'], [/swirl-2/, '#swirl:#46a5f0'], [/swirl-3/, '#swirl:#ff5d86'], [/flame/, '#flame'], [/stomp/, '#dust'], [/shadow/, '#shadow'], [/^eyes/, '#peekEyes'], [/hidden-light/, '#lantern'], [/pond/, '#puddle'],
      [/jar-yellow/, '#jar:#ffd23f'], [/jar-blue/, '#jar:#5aa9f5'], [/jar-red/, '#jar:#f5614a'], [/jar-green/, '#jar:#74c96a'], [/jar-pink/, '#jar:#ff8fc0'],
      [/happy-monster/, 'monsterYellow:joy:up'], [/sad-monster/, 'monsterBlue:sad:hold'], [/angry-monster/, 'monsterRed:angry:up'], [/scared-monster/, 'monsterGrey:scared:hold'], [/calm-monster/, 'monsterGreen:sleep:hold'], [/love-monster/, 'monsterPink:joy:hold'], [/sorted/, 'monsterRainbow:joy:up'], [/monster/, 'monster:shy:hold'],
    ],
  },
  'feelings-friends': {
    stage: ['peach', 'meadow', 'blue', 'red', 'night', 'golden', 'pink', 'meadow'],
    cast: [
      [/lost-toy/, 'teddy:happy'], [/stomp/, '#dust'], [/count/, '#count'], [/bone|treat/, '#bone'], [/carrot/, '#carrot'], [/shadow/, '#shadow'], [/hidden-friend/, 'bunny:happy:wave'], [/puddle/, '#puddle'], [/quack/, '#quack'],
      [/happy-bunny/, 'bunny:joy:up'], [/bunny/, 'bunny:joy:wave'], [/sad-kitten/, 'kitten:sad:hold'], [/kitten/, 'kitten:happy:wave'], [/angry-puppy/, 'puppy:angry:cross'], [/puppy/, 'puppy:joy:down'],
      [/hedgehog-final/, 'hedgehog:joy:up'], [/hedgehog/, 'hedgehog:scared:hold'], [/duck/, 'duck:cheeky:up'], [/baby-owl/, 'owl:joy:down'], [/owl/, 'owl:joy:up'],
    ],
  },
  'when-i-feel-big': {
    stage: ['forest', 'yellow', 'red', 'grey', 'golden', 'peach', 'bedroom', 'meadow'],
    cast: [
      [/bounce/, '#bounce'], [/present/, '#present'], [/block-1/, '#block:#5ab4f0'], [/block-2/, '#block:#ffb020'], [/block/, '#block:#74c96a'], [/knot/, '#knot'], [/teddy/, 'teddy:happy:wave'], [/peek-eye/, null], [/^friend/, 'bunny:happy:wave'], [/wave/, '#paw'],
      [/mummy/, 'mummyBear:happy:hold'], [/excited|proud/, 'bear:joy:up'], [/frustrated/, 'bear:angry:up'], [/worried/, 'bear:scared:hold'], [/shy/, 'bear:shy:hold'], [/sleepy/, 'bear:sleep:hold'], [/happy/, 'bear:joy:up'], [/^bear/, 'bear:wow:hold'],
    ],
  },
  'captain-hook': {
    stage: ['sea', 'golden', 'sea', 'sea', 'golden', 'sea', 'sea', 'sea', 'golden', 'night'],
    cast: [
      [/^ship$/, '#ship'], [/flag|ship-mast/, '#flag'], [/^croc/, 'croc:cheeky:up'], [/waves|water$|ocean/, '#splash'], [/parrot/, '#parrot'], [/fish/, '#fish'], [/hook-hand/, null], [/^hat/, null], [/swords/, '#swords'], [/sword/, '#sword'], [/clock-croc/, '#clock'], [/clock-sound/, '#tick'],
      [/^map/, '#map'], [/x-mark/, null], [/compass/, '#compass'], [/gem/, '#gem'], [/plank/, '#plank'], [/splash/, '#splash'],
      [/smee/, 'smee:happy:wave'], [/tink/, 'pixie:joy:up'], [/lost-boys/, 'lostBoy:joy:up'], [/peter-fight/, 'peter:cheeky:up'], [/peter/, 'peter:joy:up'],
      [/hook-(scared|fall|run)/, 'hook:scared:up'], [/hook-(angry|plank)/, 'hook:angry:up'], [/hook-map/, 'hook:wow:up'], [/hook/, 'hook:happy:wave'],
    ],
  },
  cinderella: {
    stage: ['cottage', 'meadow', 'cottage', 'night', 'night', 'night', 'palace', 'palace', 'cosy', 'golden'],
    cast: [
      [/stepsister1/, 'stepsister1:angry:cross'], [/stepsister2/, 'stepsister2:angry:cross'], [/broom/, '#broom'], [/mouse/, 'mouse:happy:wave'], [/mice/, ['mouse:joy:up', 'countryMouse:joy:up']], [/invitation/, '#letter'], [/castle/, '#castle'], [/trumpet/, '#trumpet'], [/crown/, '#crown'], [/window/, '#window'], [/tiara/, null],
      [/fairy/, 'fairy:joy:wave'], [/wand/, '#wand'], [/pumpkin/, '#pumpkin'], [/coach/, '#coach'], [/magic-trail/, '#sparkle'], [/slipper-fit/, '#cushion'], [/slipper/, '#slipper'], [/^stairs/, '#stairs'], [/chandelier/, '#chandelier'], [/^clock/, '#clock'],
      [/couple/, ['cinderellaBall:joy:hold', 'prince:joy:hold']], [/prince/, 'prince:happy:wave'],
      [/cinderella-sad/, 'cinderella:sad:hold'], [/cinderella-amazed/, 'cinderella:wow:up'], [/cinderella-run/, 'cinderellaBall:scared:up'], [/cinderella-(dress|dance|fit)/, 'cinderellaBall:joy:up'], [/cinderella/, 'cinderella:happy:hold'],
    ],
  },
  'snow-white': {
    stage: ['meadow', 'palace', 'dusk', 'forest', 'cottage', 'forest', 'forest', 'golden', 'forest', 'golden'],
    cast: [
      [/castle/, '#castle'], [/deer/, 'deer:happy'], [/bunny/, 'bunny:happy:wave'], [/owl/, 'owl:happy'], [/crown-queen/, null], [/^mirror/, '#mirror'], [/flame|candle/, '#candle'], [/eyes/, '#peekEyes'], [/cottage/, '#cottage'], [/^door/, null], [/chimney/, null], [/^apple/, '#apple'], [/skull/, '#butterfly'],
      [/dwarfs-sad/, ['dwarf1:sad:hold', 'dwarf2:sad:hold']], [/dwarfs-happy/, ['dwarf3:joy:up', 'dwarf5:joy:up']], [/dwarf1/, 'dwarf1:happy:wave'], [/dwarf2/, 'dwarf2:cheeky:down'], [/dwarf3/, 'dwarf3:joy:hold'], [/dwarf4/, 'dwarf4:angry:cross'], [/dwarf5/, 'dwarf5:sleep:hold'], [/dwarf6/, 'dwarf6:shy:hold'], [/dwarf7/, 'dwarf7:joy:up'],
      [/horse/, 'horse:happy'], [/couple/, ['snowWhite:joy:hold', 'prince:joy:hold']], [/prince/, 'prince:happy:wave'], [/old-woman/, 'oldWoman:cheeky:hold'], [/queen/, 'queen:angry:up'],
      [/snow-white-run/, 'snowWhite:scared:up'], [/snow-white-apple/, 'snowWhite:wow:hold'], [/snow-white-sleep/, 'snowWhite:sleep:hold'], [/snow-white-wake/, 'snowWhite:joy:up'], [/snow-white/, 'snowWhite:happy:wave'],
    ],
  },
  'winnie-the-pooh': {
    stage: ['forest', 'cosy', 'golden', 'meadow', 'forest', 'forest', 'meadow', 'golden', 'meadow', 'golden'],
    cast: [
      [/piglet-house|rabbit-door/, '#house'], [/bee-tree/, '#beeTree'], [/tree-house/, '#tree'], [/bees/, '#bees'], [/^bee/, '#bee'], [/honey-drip/, '#honeyDrip'], [/honey-jars/, '#honeyJars'], [/honey-pot/, '#honeyPot'], [/tummy/, null], [/acorn/, '#acorn'], [/bounce/, '#bounce'], [/mud-splash/, '#puddle:#a4683f'], [/carrots/, '#carrot'], [/pop-effect/, '#pop'],
      [/roo/, 'roo:joy:up'], [/owl/, 'owl:happy'], [/friends-fall/, ['piglet:joy:up', 'tiger:joy:up']],
      [/pooh-tigger/, 'honeyBear:wow:up'], [/piglet-tigger/, 'piglet:scared:up'], [/tigger/, 'tiger:joy:up'], [/piglet-(worried)/, 'piglet:scared:hold'], [/piglet/, 'piglet:joy:wave'], [/rabbit-push/, 'rabbit:angry:up'], [/rabbit/, 'rabbit:happy:wave'],
      [/pooh-(sad|mud)/, 'honeyBear:sad:hold'], [/pooh-(stuck|fly|climb)/, 'honeyBear:wow:up'], [/pooh-(happy|end)/, 'honeyBear:joy:up'], [/pooh/, 'honeyBear:happy:wave'],
    ],
  },
};

/** 'actor[:mood[:pose]]' or '#prop[:tint]' → props for <Sprite> */
export function parseSprite(spec) {
  const [name, a, b] = spec.split(':');
  return name[0] === '#' ? { prop: name.slice(1), tint: a } : { actor: name, mood: a, pose: b };
}

/** The sprites standing on a hotspot; empty when it is only a detail of another drawing. */
export function castElement(storyId, elementId) {
  const rule = [...THEATRE[storyId].cast, ...COMMON].find(([re]) => re.test(elementId));
  return rule?.[1] ? [rule[1]].flat().map(parseSprite) : [];
}
