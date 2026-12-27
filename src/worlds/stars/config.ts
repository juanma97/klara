import { BoatParts, FishParts, HeartShine, Kite, LittleHouse } from '../../art/drawings'
import { StarCover, StarEnding } from '../../art/endings'
import * as game from '../../art/games'
import { Z1, Z2, Z3, Z5, Z6, Z7, Z8 } from '../../art/scenes'
import { StarWord } from '../../art/words'
import { Star } from '../../characters/Star'
import { ui } from '../../content/hr'
import type { World } from '../types'

const who = (x: number, y: number, scale: number) => ({ x, y, scale })

export const stars: World = {
  id: 'stars',
  ...ui.worlds.stars,
  praise: 'bravo_z',
  farewell: 'end_z',
  background: 'linear-gradient(#3d4a80, #7d79a8)',
  hill: 'transparent',
  Cover: StarCover,
  Ending: StarEnding,
  steps: [
    {
      kind: 'song',
      lyrics: ui.lullaby,
      lineSeconds: 4.96,
      stars: [
        [60, 70],
        [130, 40],
        [270, 40],
        [340, 75],
        [355, 170],
        [50, 175],
        [305, 235],
        [95, 240],
      ],
    },
    {
      kind: 'story',
      Character: Star,
      scenes: [
        { text: 'z1', who: who(200, 170, 1.25), Background: Z1 },
        { text: 'z2', who: who(90, 190, 0.9), Background: Z2 },
      ],
    },
    {
      kind: 'tap',
      intro: 'g1',
      done: 'g1_ok',
      label: ui.taps.cloud,
      spots: [
        { x: 75, y: 90 },
        { x: 210, y: 55 },
        { x: 325, y: 115 },
        { x: 115, y: 220 },
        { x: 280, y: 235 },
      ],
      Backdrop: game.SkyBackdrop,
      Item: game.Cloud,
      After: game.Shining,
    },
    {
      kind: 'story',
      Character: Star,
      scenes: [
        { text: 'z3', who: who(200, 150, 0.6), Background: Z3 },
        { text: 'z4', who: who(200, 160, 1.15), Background: Z1 },
        { text: 'z5', who: who(330, 60, 0.4), Background: Z5 },
        { text: 'z6', who: who(290, 90, 0.75), Background: Z6 },
      ],
    },
    {
      kind: 'tap',
      intro: 'g2',
      done: 'g2_ok',
      label: ui.taps.lamp,
      spots: [
        { x: 190, y: 260 },
        { x: 265, y: 215 },
        { x: 345, y: 165 },
      ],
      Backdrop: game.HarbourBackdrop,
      Item: game.LampOff,
      After: game.LampOn,
    },
    {
      kind: 'story',
      Character: Star,
      scenes: [
        { text: 'z7', who: who(120, 80, 0.6), Background: Z7 },
        { text: 'z8', who: who(200, 170, 1.25), Background: Z8 },
      ],
    },
    {
      kind: 'count',
      stars: [
        [50, 60],
        [135, 95],
        [220, 48],
        [320, 80],
        [80, 168],
        [178, 185],
        [270, 155],
        [355, 180],
        [125, 250],
        [262, 248],
      ],
    },
    {
      kind: 'join',
      drawings: [
        {
          text: 'zmaj',
          points: [
            [200, 45],
            [295, 145],
            [200, 290],
            [105, 145],
          ],
          fill: '#cf5f4c',
          Detail: Kite,
        },
        {
          text: 'kuca',
          points: [
            [110, 300],
            [110, 170],
            [200, 75],
            [290, 170],
            [290, 300],
          ],
          fill: '#e8c3a0',
          Detail: LittleHouse,
        },
        {
          text: 'srce',
          points: [
            [200, 310],
            [90, 205],
            [85, 120],
            [145, 80],
            [200, 125],
            [255, 80],
            [315, 120],
            [310, 205],
          ],
          fill: '#c65a48',
          Detail: HeartShine,
        },
        {
          text: 'brod',
          points: [
            [75, 230],
            [190, 230],
            [190, 65],
            [300, 230],
            [335, 230],
            [275, 300],
            [130, 300],
          ],
          fill: '#fbf1e2',
          Detail: BoatParts,
        },
        {
          text: 'riba',
          points: [
            [55, 190],
            [140, 115],
            [240, 142],
            [350, 105],
            [312, 190],
            [350, 275],
            [240, 238],
            [140, 265],
          ],
          fill: '#e48f48',
          Detail: FishParts,
        },
      ],
    },
    { kind: 'word', words: ui.words.stars, clips: ['w_star', 'en0', 'es0'], Picture: StarWord },
  ],
}
