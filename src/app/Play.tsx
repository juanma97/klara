import type { CSSProperties } from 'react'
import type { AudioSnapshot } from '../audio/player'
import { Candle } from '../components/Candle'
import { ListenButton } from '../components/ListenButton'
import { NextButton } from '../components/NextButton'
import { PreviousButton } from '../components/PreviousButton'
import { StepBar } from '../components/StepBar'
import { spoken } from '../content/hr'
import { Goodbye } from '../steps/Goodbye'
import { worlds } from '../worlds'
import styles from './Play.module.css'
import { canGoBack, currentStep, type Session } from './session'

interface Props {
  session: Session
  audio: AudioSnapshot
  talking: boolean
  remaining: number
  limit: number
  onBack: () => void
  onAct: (action: string) => void
  onNext: () => void
  onPrevious: () => void
  waiting: boolean
  onListen: () => void
}

export function Play({
  session,
  audio,
  talking,
  remaining,
  limit,
  onBack,
  onAct,
  onNext,
  onPrevious,
  waiting,
  onListen,
}: Props) {
  const world = session.world!
  const { config, definition } = currentStep(session)
  const inStep = session.phase === 'step'
  const timeUp = session.phase === 'timeUp'
  const caption = inStep ? definition.caption?.(session.step, config, audio) : null
  const praise = session.praised ? `${spoken[world.praise]} ` : ''
  // La despedida usa el cielo nocturno del primer mundo.
  const background = timeUp ? worlds[0].background : world.background

  return (
    <main className={styles.play} style={{ '--background': background } as CSSProperties}>
      <StepBar
        total={world.steps.length}
        current={session.stepIndex}
        finished={!inStep}
        onBack={onBack}
      >
        <Candle remaining={remaining} limit={limit} />
      </StepBar>
      <div className={styles.stage} data-talking={talking}>
        {inStep ? (
          <definition.View
            key={session.screen}
            config={config}
            state={session.step}
            act={onAct}
            audio={audio}
          />
        ) : (
          <Goodbye world={world} timeUp={timeUp} />
        )}
      </div>
      <div className={styles.foot}>
        <div>
          <p className={styles.say} aria-live="polite">
            {caption ?? praise + spoken[session.line]}
          </p>
          <div className={styles.row}>
            <PreviousButton disabled={!canGoBack(session)} onClick={onPrevious} />
            <ListenButton onClick={onListen} />
            <NextButton key={session.screen} toHome={!inStep} waiting={waiting} onClick={onNext} />
          </div>
        </div>
      </div>
    </main>
  )
}
