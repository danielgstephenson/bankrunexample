import { Table1 } from "./Table1";
import type { Treatment } from "./Treatment";

export type InstructionsProps = {
  treatment: Treatment
}

export function Instructions({ treatment } : InstructionsProps) {
  const RH = `${treatment.RH.toFixed(2)}`
  const D = `${treatment.D.toFixed(2)}`
  return (
    <div className="instructions">
      <p>(other instructions)...</p>
      <div style={{height:'10px'}}/>
      <p>If the quality is high and you withdraw before stage 3, then your payoff is {D}.</p>
      <p>If the quality is high and you hold until stage 3, then your payoff is {RH}.</p>
      <div style={{height:'10px'}}/>
      <p>If the quality low and you withdraw during stage 1, then your payoff is given by the following table:</p>
      <Table1 treatment={treatment}/>
      <div style={{height:'10px'}}/>
      <p> 
        If the quality is low, you withdraw during stage 2, and 1 person withdrew in stage 1,
        then your payoff is given by the following table:
      </p>
      <div style={{height:'10px'}}/>
      <p>...(other instructions)</p>
    </div>
  )
}
