import { HedgehogCover, HedgehogEnding } from '../../art/endings'
import { Bear, Fox, FoxHouse, HomeTree, Wolf } from '../../art/forest'
import * as game from '../../art/games'
import * as scene from '../../art/hedgehogScenes'
import * as place from '../../art/places'
import { At } from '../../art/shapes'
import { HedgehogWord } from '../../art/words'
import { HedgehogInStory } from '../../art/storyCharacters'
import { ui, type TextKey } from '../../content/hr'
import type { StepConfig, StoryScene, World } from '../types'

const tell = (...scenes: [TextKey, number, number, StoryScene['Background']][]): StepConfig => ({
  kind: 'story',
  Character: HedgehogInStory,
  scenes: scenes.map(([text, x, scale, Background]) => ({
    text,
    who: { x, y: 310, scale },
    Background,
  })),
})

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
    tell(['h1', 200, 1.55, scene.H1], ['h2', 200, 1.4, scene.H2], ['h3', 130, 1.2, scene.H3]),
    { kind: 'spines', groups: 5 },
    tell(['h4', 95, 0.95, scene.H4]),
    {
      kind: 'tap',
      intro: 'g5',
      done: 'g5_ok',
      label: ui.taps.food,
      spots: [
        { x: 190, y: 265 },
        { x: 260, y: 255 },
        { x: 330, y: 265 },
        { x: 290, y: 190 },
      ],
      to: { x: 180, y: 165 },
      Backdrop: game.FeastBackdrop,
      Item: game.Food,
    },
    tell(['h5', 95, 0.95, scene.H5], ['h6', 120, 1.1, scene.H6], ['h7', 250, 1.1, scene.H7]),
    {
      kind: 'path',
      trail: 'M55 335H290C390 335 390 205 290 205H110C10 205 10 80 110 80H305',
      Companion: Fox,
      places: [
        {
          x: 55,
          y: 335,
          Art: () => (
            <At x={-8} y={5} s={0.8}>
              <FoxHouse />
            </At>
          ),
        },
        { x: 192, y: 335, Art: place.Bridge },
        { x: 355, y: 270, Art: place.Meadow, Friend: Wolf },
        { x: 232, y: 205, Art: place.Flowers },
        { x: 95, y: 205, Art: place.Stump, Friend: Bear },
        { x: 105, y: 80, Art: place.BerryBush },
        {
          x: 305,
          y: 80,
          Art: () => (
            <At x={8} y={20} s={0.55}>
              <HomeTree />
            </At>
          ),
        },
      ].map((spot, i) => ({ ...spot, label: ui.places[i] })),
    },
    tell(['h8', 105, 0.9, scene.H8], ['h9', 140, 0.65, scene.H9], ['h10', 160, 1.3, scene.H10]),
    {
      kind: 'tap',
      intro: 'g6',
      done: 'g6_ok',
      label: ui.taps.leaf,
      spots: [
        { x: 60, y: 90 },
        { x: 175, y: 60 },
        { x: 110, y: 190 },
        { x: 220, y: 170 },
        { x: 55, y: 250 },
      ],
      to: { x: 120, y: 305 },
      Backdrop: game.BedBackdrop,
      Item: game.FallenLeaf,
    },
    tell(
      ['h11', 120, 1.1, scene.H11],
      ['h12', 85, 0.9, scene.H12],
      ['h13', 250, 1.1, scene.H13],
      ['h14', 190, 1.1, scene.H14],
    ),
    {
      kind: 'word',
      words: ui.words.hedgehog,
      clips: ['w_hog', 'en1', 'es1'],
      Picture: HedgehogWord,
    },
  ],
}
