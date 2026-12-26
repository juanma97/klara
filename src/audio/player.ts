import type { ClipKey } from '../content/hr'

/** Lo mínimo de <audio> que usa el reproductor (así se puede sustituir en los tests). */
export interface MediaLike {
  src: string
  muted: boolean
  volume: number
  currentTime: number
  onended: ((event: Event) => void) | null
  onerror: OnErrorEventHandler
  ontimeupdate: ((event: Event) => void) | null
  play(): Promise<void>
  pause(): void
}

export interface AudioSnapshot {
  clip: ClipKey | null
  time: number
}

const IDLE: AudioSnapshot = { clip: null, time: 0 }

export const clipUrl = (key: ClipKey) => `/audio/${key}.mp3`

/** Un elemento <audio> para voz y música y otro para efectos, siempre reutilizados. */
export class AudioPlayer {
  private queue: ClipKey[] = []
  private done: (() => void) | null = null
  private failed = false
  private token = 0
  private snapshot = IDLE
  private listeners = new Set<() => void>()
  private blobs = new Map<ClipKey, string>()
  private finishing: (() => void) | null = null
  private unlocked = false

  constructor(
    private voice: MediaLike = new Audio(),
    private fx: MediaLike = new Audio(),
  ) {}

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  getSnapshot = () => this.snapshot

  private emit(snapshot: AudioSnapshot) {
    this.snapshot = snapshot
    this.listeners.forEach((listener) => listener())
  }

  private url(key: ClipKey) {
    return this.blobs.get(key) ?? clipUrl(key)
  }

  get busy() {
    return this.snapshot.clip !== null
  }

  /** Debe llamarse dentro de un toque: deja el canal de efectos listo en iPhone. */
  unlock() {
    if (this.unlocked) return
    this.unlocked = true
    this.fx.muted = true
    this.fx.src = this.url('d0')
    this.fx
      .play()
      .then(() => {
        this.fx.pause()
        this.fx.muted = false
      })
      .catch(() => {
        this.fx.muted = false
      })
  }

  /** Sustituye lo que suene por esta cola. `onDone` solo se llama si todo sonó. */
  play(keys: ClipKey[], onDone?: () => void) {
    this.stop()
    this.queue = [...keys]
    this.done = onDone ?? null
    this.failed = false
    this.advance()
  }

  enqueue(keys: ClipKey[]) {
    this.queue.push(...keys)
    if (!this.busy) this.advance()
  }

  private advance() {
    const token = ++this.token
    const key = this.queue.shift()
    if (!key) {
      const done = this.failed ? null : this.done
      this.done = null
      this.emit(IDLE)
      done?.()
      this.settle()
      return
    }
    const once = (failed: boolean) => {
      if (token !== this.token) return
      this.failed ||= failed
      this.advance()
    }
    this.voice.onended = () => once(false)
    this.voice.onerror = () => once(true)
    this.voice.ontimeupdate = () => {
      if (token === this.token) this.emit({ clip: key, time: this.voice.currentTime })
    }
    this.voice.src = this.url(key)
    this.emit({ clip: key, time: 0 })
    this.voice.play().catch((error: Error) => {
      if (token !== this.token || error.name === 'AbortError') return
      // Sin permiso para sonar no tiene sentido seguir con la cola.
      if (error.name === 'NotAllowedError') this.queue = []
      once(true)
    })
  }

  stop() {
    this.token++
    this.queue = []
    this.done = null
    this.voice.pause()
    if (this.busy) this.emit(IDLE)
    this.settle()
  }

  /** Deja terminar la frase actual (con un máximo) y avisa. Devuelve cómo cancelarlo. */
  finishCurrent(callback: () => void, maxMs: number): () => void {
    this.queue = []
    this.done = null
    if (!this.busy) {
      callback()
      return () => {}
    }
    const timer = setTimeout(() => this.stop(), maxMs)
    this.finishing = () => {
      clearTimeout(timer)
      callback()
    }
    return () => {
      clearTimeout(timer)
      this.finishing = null
    }
  }

  private settle() {
    const finishing = this.finishing
    this.finishing = null
    finishing?.()
  }

  effect(key: ClipKey) {
    this.fx.src = this.url(key)
    this.fx.volume = 0.5
    this.fx.play().catch(() => {})
  }

  preload(keys: ClipKey[]) {
    for (const key of new Set(keys)) {
      if (this.blobs.has(key)) continue
      fetch(clipUrl(key))
        .then((response) => (response.ok ? response.blob() : Promise.reject(new Error())))
        .then((blob) => this.blobs.set(key, URL.createObjectURL(blob)))
        .catch(() => {})
    }
  }
}
