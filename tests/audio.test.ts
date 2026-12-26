// @vitest-environment node
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { silentClips, spoken } from '../src/content/hr'

describe('audios', () => {
  it.each([...Object.keys(spoken), ...silentClips])('existe public/audio/%s.mp3', (key) => {
    expect(existsSync(`public/audio/${key}.mp3`)).toBe(true)
  })
})
