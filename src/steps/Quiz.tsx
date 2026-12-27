import type { ConfigOf } from '../worlds/types'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  question: number
  wrong: number[]
  solved: boolean
}

const start = (question: number): State => ({ question, wrong: [], solved: false })

function View({ config, state, act }: StepViewProps<ConfigOf<'quiz'>, State>) {
  const { options, answer } = config.questions[state.question]
  return (
    <div key={state.question} className={`fade ${styles.options}`}>
      {options.map(({ label, Picture }, i) => {
        const mark = state.wrong.includes(i)
          ? styles.wrong
          : state.solved && i === answer
            ? styles.right
            : ''
        return (
          <button
            key={label}
            type="button"
            className={`${styles.option} ${mark}`}
            aria-label={label}
            onClick={() => act(String(i))}
          >
            <svg viewBox="0 0 100 104" aria-hidden="true">
              <Picture />
            </svg>
            <span aria-hidden="true">{'abc'[i]}</span>
          </button>
        )
      })}
    </div>
  )
}

export const quiz: StepDefinition<ConfigOf<'quiz'>, State> = {
  init: ({ questions }, _, fromEnd) => start(fromEnd ? questions.length - 1 : 0),
  say: ({ question, wrong, solved }, { questions }) => {
    if (solved) return ['yes']
    const { text } = questions[question]
    return wrong.length ? ['no', text] : [text]
  },
  act: (state, { questions }, action) => {
    if (state.solved) return null
    const choice = Number(action)
    if (choice === questions[state.question].answer) {
      return { state: { ...state, solved: true }, voice: 'say' }
    }
    const wrong = state.wrong.includes(choice) ? state.wrong : [...state.wrong, choice]
    return { state: { ...state, wrong }, voice: 'say' }
  },
  next: ({ question }, { questions }) =>
    question < questions.length - 1
      ? { state: start(question + 1), voice: 'say', freshScreen: true }
      : null,
  back: ({ question }) =>
    question > 0 ? { state: start(question - 1), voice: 'say', freshScreen: true } : null,
  won: ({ solved }) => solved,
  clips: ({ questions }) => ['yes', 'no', ...questions.map((q) => q.text)],
  View,
}
