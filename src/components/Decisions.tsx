import { Fragment } from "react/jsx-runtime"
import type { Counts } from "./Counts"
import { Plot } from "./Plot"
import type { Treatment } from "./Treatment"
import { getPayoff } from "./getPayoff"

export type DecisionsProps = {
  informed: boolean
  treatment: Treatment
  quality: string
  stage: number
  action: number
  otherCounts: Counts
  advance: (action: number) => void
}

export function Decisions({ informed, treatment, quality, stage, action, otherCounts, advance } : DecisionsProps) {
  const n1 = action === 1 ? otherCounts.n1 + 1 : otherCounts.n1
  const n2 = action === 2 ? otherCounts.n2 + 1 : otherCounts.n2
  const payoff = getPayoff(action, n1, n2, quality, treatment)
  return (
    <div className="decisions">
      <div style={{height:'10px'}}/>
      <Plot treatment={treatment} quality={quality} stage={stage} action={action} otherCounts={otherCounts}/>
      {stage > action || stage > 2 ? null : (
        <Fragment>
          <p>It is currently stage {stage}.</p>
          {informed ? <p>The quality is <b>{quality}</b>.</p> : <p>You are uninfomed.</p>}
          <p>What will you do this stage?</p>
          <div style={{height:'10px'}}/>
          <div className="actions">
            <button onClick={() => advance(stage)}>Withdraw</button>
            <button onClick={() => advance(3)}>Hold</button>
          </div>
        </Fragment>
      )}
      {stage <= action || stage > 2 ? null : (
        <Fragment>
          <p>It is currently stage {stage}.</p>
          {informed ? <p>The quality is <b>{quality}</b>.</p> : <p>You are uninfomed.</p>}
          <p>You withdrew in stage {action}.</p>
          <div style={{height:'10px'}}/>
          <div className="actions">
            <button onClick={() => advance(action)}>Continue</button>
          </div>
        </Fragment>
      )}
      { stage < 3 ? null : (
        <Fragment>
          <p>It is currently stage {stage}.</p>
          {informed ? <p>The quality is <b>{quality}</b>.</p> : <p>You are uninfomed.</p>}
          <p>You withdrew in stage {action} and earned {payoff.toFixed(2)}.</p>
          <div style={{height:'10px'}}/>
          <div className="actions">
            <button onClick={() => advance(action)}>Continue</button>
          </div>
        </Fragment>
      )}
    </div>
  )
}
