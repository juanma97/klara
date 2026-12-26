import { ui } from '../content/hr'
import type { ConfigOf } from '../worlds/types'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

const LANGUAGES = ['hr', 'en', 'es']

function View({ config, act }: StepViewProps<ConfigOf<'word'>, null>) {
  const { Picture, words } = config
  return (
    <div className={`fade ${styles.words}`}>
      <svg className={styles.picture} viewBox="0 0 400 145" aria-hidden="true">
        <Picture />
      </svg>
      {words.map((word, i) => (
        <button
          key={LANGUAGES[i]}
          type="button"
          className={styles.word}
          onClick={() => act(String(i))}
        >
          <span lang={LANGUAGES[i]}>{word}</span>
          <small>{ui.languages[i]}</small>
        </button>
      ))}
    </div>
  )
}

export const word: StepDefinition<ConfigOf<'word'>, null> = {
  init: () => null,
  say: () => ['word'],
  act: (state, { clips }, action) => ({ state, voice: [clips[Number(action)]] }),
  clips: ({ clips }) => ['word', ...clips],
  View,
}
