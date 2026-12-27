import { ProfessorCover, ProfessorEnding } from '../../art/endings'
import { FloatScene, MagnetScene, MeltScene, PlantScene } from '../../art/experiments'
import * as game from '../../art/games'
import * as item from '../../art/items'
import * as picture from '../../art/quiz'
import { R1, R2, R3, R4, R5, R6, R7, R8 } from '../../art/scenes'
import { ProfessorInStory } from '../../art/storyCharacters'
import { ProfessorWord } from '../../art/words'
import { ui } from '../../content/hr'
import type { World } from '../types'

const who = (x: number, y: number, scale: number) => ({ x, y, scale })
const { answers, items } = ui

export const professor: World = {
  id: 'professor',
  ...ui.worlds.professor,
  praise: 'bravo_p',
  farewell: 'end_p',
  background: 'linear-gradient(#e9b48f, #f1cfa4)',
  hill: '#7a9f8b',
  Cover: ProfessorCover,
  Ending: ProfessorEnding,
  steps: [
    {
      kind: 'story',
      Character: ProfessorInStory,
      scenes: [
        { text: 'r1', who: who(200, 318, 1.1), Background: R1 },
        { text: 'r2', who: who(70, 312, 0.78), Background: R2 },
      ],
    },
    {
      kind: 'tap',
      intro: 'g3',
      done: 'g3_ok',
      label: ui.taps.crumb,
      spots: [
        { x: 60, y: 90 },
        { x: 150, y: 170 },
        { x: 240, y: 80 },
        { x: 330, y: 160 },
      ],
      to: { x: 160, y: 292 },
      Backdrop: R2,
      Item: game.Crumb,
    },
    {
      kind: 'story',
      Character: ProfessorInStory,
      scenes: [
        { text: 'r3', who: who(70, 312, 0.78), Background: R3 },
        { text: 'r4', who: who(70, 312, 0.78), Background: R4 },
        { text: 'r5', who: who(70, 312, 0.78), Background: R5 },
        { text: 'r6', who: who(70, 312, 0.78), Background: R6 },
      ],
    },
    {
      kind: 'tap',
      intro: 'g4',
      done: 'g4_ok',
      label: ui.taps.puff,
      spots: [
        { x: 60, y: 110 },
        { x: 110, y: 210 },
        { x: 200, y: 130 },
      ],
      to: { x: 275, y: 290 },
      Backdrop: R6,
      Item: game.Puff,
    },
    {
      kind: 'story',
      Character: ProfessorInStory,
      scenes: [
        { text: 'r7', who: who(70, 312, 0.78), Background: R7 },
        { text: 'r8', who: who(200, 318, 1.1), Background: R8 },
      ],
    },
    {
      kind: 'quiz',
      questions: [
        {
          text: 'q1',
          answer: 1,
          options: [
            { label: answers.owl, Picture: picture.OwlPicture },
            { label: answers.ants, Picture: picture.AntsPicture },
            { label: answers.hedgehog, Picture: picture.HedgehogPicture },
          ],
        },
        {
          text: 'q2',
          answer: 2,
          options: [
            { label: answers.leaf, Picture: picture.LeafPicture },
            { label: answers.apple, Picture: picture.ApplePicture },
            { label: answers.stone, Picture: picture.StonePicture },
          ],
        },
        {
          text: 'q3',
          answer: 0,
          options: [
            { label: answers.leaf, Picture: picture.LeafPicture },
            { label: answers.key, Picture: picture.KeyPicture },
            { label: answers.cube, Picture: picture.CubePicture },
          ],
        },
      ],
    },
    {
      kind: 'experiment',
      experiment: {
        order: 'free',
        target: { x: 200, y: 235, radius: 130 },
        items: [
          { id: 'apple', label: items.apple, x: 60, y: 55, Art: item.Apple },
          { id: 'stone', label: items.stone, x: 153, y: 55, Art: item.Stone },
          { id: 'leaf', label: items.leaf, x: 247, y: 55, Art: item.Leaf },
          { id: 'key', label: items.key, x: 340, y: 55, Art: item.Key },
        ],
        Scene: FloatScene,
        first: 'b0',
        results: { apple: 'b1', stone: 'b2', leaf: 'b3', key: 'b4' },
        last: 'b5',
      },
    },
    {
      kind: 'experiment',
      experiment: {
        order: 'fixed',
        target: { x: 200, y: 185, radius: 95 },
        items: [
          { id: 'sun', label: items.sun, x: 75, y: 75, Art: item.Sun },
          { id: 'flake', label: items.flake, x: 325, y: 75, Art: item.Flake },
        ],
        Scene: MeltScene,
        lines: ['a1', 'a2', 'a3'],
      },
    },
    {
      kind: 'experiment',
      experiment: {
        order: 'free',
        target: { x: 200, y: 235, radius: 115 },
        items: [
          { id: 'nail', label: items.nail, x: 60, y: 55, Art: item.Nail },
          { id: 'cube', label: items.cube, x: 153, y: 55, Art: item.Cube },
          { id: 'clip', label: items.clip, x: 247, y: 55, Art: item.Clip },
          { id: 'plume', label: items.plume, x: 340, y: 55, Art: item.Plume },
        ],
        Scene: MagnetScene,
        first: 'm0',
        results: { nail: 'm1', cube: 'm2', clip: 'm3', plume: 'm4' },
        last: 'm5',
      },
    },
    {
      kind: 'experiment',
      experiment: {
        order: 'fixed',
        target: { x: 200, y: 250, radius: 105 },
        items: [
          { id: 'seed', label: items.seed, x: 70, y: 70, Art: item.Seed },
          { id: 'water', label: items.water, x: 200, y: 60, Art: item.WateringCan },
          { id: 'sun', label: items.sun, x: 330, y: 70, Art: item.Sun },
        ],
        Scene: PlantScene,
        lines: ['s0', 's1', 's2', 's3'],
      },
    },
    {
      kind: 'word',
      words: ui.words.professor,
      clips: ['w_prof', 'en2', 'es2'],
      Picture: ProfessorWord,
    },
  ],
}
