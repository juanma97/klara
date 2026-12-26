import { HedgehogCover, HedgehogEnding } from '../../art/endings'
import * as place from '../../art/places'
import { H1, H2, H3, H4, H5, H6, H7, H8 } from '../../art/scenes'
import { HedgehogWord } from '../../art/words'
import { HedgehogInStory } from '../../art/storyCharacters'
import { ui } from '../../content/hr'
import type { World } from '../types'

const who = (x: number, y: number, scale: number) => ({ x, y, scale })

const PLACES = [
  [52, 335, place.Meadow],
  [58, 222, place.Mushroom],
  [172, 318, place.Lake],
  [165, 212, place.Stump],
  [290, 335, place.Bridge],
  [268, 222, place.Flowers],
  [60, 95, place.OwlTree],
  [178, 98, place.BerryBush],
  [355, 248, place.HareHouse],
  [322, 92, place.Den],
] as const

export const hedgehog: World = {
  id: 'hedgehog',
  ...ui.worlds.hedgehog,
  praise: 'bravo_j',
  farewell: 'end_j',
  background: 'linear-gradient(#d9a066, #8fa073)',
  hill: '#4b6a55',
  Cover: HedgehogCover,
  Ending: HedgehogEnding,
  steps: [
    {
      kind: 'story',
      Character: HedgehogInStory,
      scenes: [
        { text: 'h1', who: who(200, 310, 1.55), Background: H1 },
        { text: 'h2', who: who(250, 310, 1.1), Background: H2 },
        { text: 'h3', who: who(150, 310, 1.1), Background: H3 },
        { text: 'h4', who: who(130, 310, 1), Background: H4 },
        { text: 'h5', who: who(105, 310, 0.9), Background: H5 },
        { text: 'h6', who: who(105, 310, 0.9), Background: H6 },
        { text: 'h7', who: who(200, 310, 1.3), Background: H7 },
        { text: 'h8', who: who(200, 310, 1.6), Background: H8 },
      ],
    },
    {
      kind: 'path',
      places: PLACES.map(([x, y, Art], i) => ({ x, y, Art, label: ui.places[i] })),
      links: [
        [0, 1],
        [0, 2],
        [1, 3],
        [1, 6],
        [2, 3],
        [2, 4],
        [3, 5],
        [3, 7],
        [4, 5],
        [4, 8],
        [5, 8],
        [5, 9],
        [6, 7],
        [7, 9],
      ],
      goal: 9,
    },
    { kind: 'spines', groups: 5, target: { x: 185, y: 135, radius: 140 } },
    {
      kind: 'word',
      words: ui.words.hedgehog,
      clips: ['w_hog', 'en1', 'es1'],
      Picture: HedgehogWord,
    },
  ],
}
