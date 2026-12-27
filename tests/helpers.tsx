import { act, fireEvent, render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { App } from '../src/app/App'
import { AudioPlayer, type MediaLike } from '../src/audio/player'
import type { LimitStatus } from '../api/_lib/limit'

export class FakeMedia implements MediaLike {
  src = ''
  muted = false
  volume = 1
  currentTime = 0
  onended: MediaLike['onended'] = null
  onerror: MediaLike['onerror'] = null
  ontimeupdate: MediaLike['ontimeupdate'] = null
  played: string[] = []
  play() {
    this.played.push(this.src.replace(/^\/audio\/|\.mp3$/g, ''))
    return Promise.resolve()
  }
  pause() {}
  /** Termina el clip actual y los que vengan encadenados. */
  finish(times = 1) {
    for (let i = 0; i < times; i++) act(() => this.onended?.(new Event('ended')))
  }
}

export const NOW = new Date('2026-05-01T10:00:00Z').getTime()

export const status = (over: Partial<LimitStatus> = {}): LimitStatus => ({
  usedSeconds: 0,
  limitSeconds: 600,
  unlockAt: null,
  serverNow: NOW,
  locked: false,
  ...over,
})

let narrator: FakeMedia

export const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

export async function renderApp(reply: () => LimitStatus = status) {
  vi.useFakeTimers()
  vi.setSystemTime(NOW)
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string) =>
      url.startsWith('/api/')
        ? Promise.resolve(Response.json(reply()))
        : Promise.reject(new Error('sin audio en tests')),
    ),
  )
  const voice = new FakeMedia()
  const fx = new FakeMedia()
  narrator = voice
  const view = render(<App player={new AudioPlayer(voice, fx)} />)
  await advance(10)
  return { voice, fx, ...view }
}

export const button = (name: string | RegExp) => screen.getByRole('button', { name })
export const tap = (name: string | RegExp) => fireEvent.click(button(name))

export async function openWorld(name: RegExp) {
  tap(name)
  await advance(10)
}

/** Pulsa «Dalje» las veces indicadas, dejando que se cuente cada fragmento. */
export async function skip(times: number) {
  for (let i = 0; i < times; i++) {
    await advance(1900)
    if (button('Dalje').hasAttribute('disabled')) narrator.finish()
    tap('Dalje')
  }
}

export const said = () => document.querySelector('[aria-live]')!.textContent
