import type { Counts } from "./Counts"
import { getPayoff } from "./getPayoff"
import type { Treatment } from "./Treatment"

export type PlotProps = {
  treatment: Treatment
  quality: string
  stage: number
  action: number
  otherCounts: Counts
}

export function Plot({ treatment, quality, stage, action, otherCounts } : PlotProps) {
  const RH = treatment.RH
  const n1 = action === 1 ? otherCounts.n1 + 1 : otherCounts.n1
  const n2 = action === 2 ? otherCounts.n2 + 1 : otherCounts.n2
  const n3 = action === 3 ? otherCounts.n3 + 1 : otherCounts.n3
  const pay1 = getPayoff(1, n1, n2, quality, treatment)
  const pay2 = getPayoff(2, n1, n2, quality, treatment)
  const pay3 = getPayoff(3, n1, n2, quality, treatment)
  const h1 = stage === 3 && n1 > 0 ? 420 * pay1 / RH : 0
  const h2 = stage === 3 && n2 > 0 ? 420 * pay2 / RH : 0
  const h3 = stage === 3 && n3 > 0 ? 420 * pay3 / RH : 0
  const barGreen = 'hwb(130 0% 30% / 1)'
  const barGray = 'hwb(130 100% 60% / 1)'
  const labelGreen = 'hwb(130 0% 50% / 0.2)'
  const stageOutline = '4px solid hwb(215 0% 0%)'
  const barStyle1 = {height: `${h1}px`, background: action === 1 ? barGreen : barGray}
  const barStyle2 = {height: `${h2}px`, background: action === 2 ? barGreen : barGray}
  const barStyle3 = {height: `${h3}px`, background: action === 3 ? barGreen : barGray}
  const labelStyle1 = {background: action === 1 ? labelGreen : 'none'}
  const labelStyle2 = {background: action === 2 ? labelGreen : 'none'}
  const labelStyle3 = {background: action === 3 && stage === 3 ? labelGreen : 'none'}
  const stageStyle1 = {...labelStyle1, outline: stage === 1 ? stageOutline : 'none'}
  const stageStyle2 = {...labelStyle2, outline: stage === 2 ? stageOutline : 'none'}
  const stageStyle3 = {...labelStyle3, outline: stage === 3 ? stageOutline : 'none'}
  return (
    <div className="plot">
      <div className="plot-row">
        <div className="bar-area"><div className="bar" style={barStyle1}></div></div>
        <div className="bar-area"><div className="bar" style={barStyle2}></div></div>
        <div className="bar-area"><div className="bar" style={barStyle3}></div></div>
      </div>
      <div className="plot-row">
        <div className="label" style={stageStyle1}>Stage 1</div>
        <div className="label" style={stageStyle2}>Stage 2</div>
        <div className="label" style={stageStyle3}>Stage 3</div>
      </div>
      <div className="plot-row">
        <div className="label" style={labelStyle1}>
          {stage > 1 ? <span>{n1} Withdrew</span> : null}
        </div>
        <div className="label" style={labelStyle2}>
          {stage > 2 ? <span>{n2} Withdrew</span> : null}
        </div>
        <div className="label" style={labelStyle3}>
          {stage > 2 ? <span>{n3} Withdrew</span> : null}
        </div>
      </div>
      <div className="plot-row">
        <div className="label" style={labelStyle1}>
          {stage > 2 && n1 > 0 ? <span>Earned {pay1.toFixed(2)}</span> : null}
        </div>
        <div className="label" style={labelStyle2}>
          {stage > 2 && n2 > 0 ? <span>Earned {pay2.toFixed(2)}</span> : null}
        </div>
        <div className="label" style={labelStyle3}>
          {stage > 2 && n3 > 0 ? <span>Earned {pay3.toFixed(2)}</span> : null}
        </div>
      </div>
    </div>
  )
}