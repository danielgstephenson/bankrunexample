import { Fragment } from "react/jsx-runtime";
import { Table1 } from "./Table1";
import { Table2 } from "./Table2";
import type { Treatment } from "./Treatment";
import { Table3 } from "./Table3";

export type InstructionsProps = {
  treatment: Treatment
}

export function Instructions({ treatment } : InstructionsProps) {
  const RH = treatment.RH
  const RL = treatment.RL
  const D = treatment.D
  const lambda = treatment.lambda
  const n = treatment.n
  const threshold = Math.floor(n*lambda*RL/D)
  return (
    <div className="instructions">
      <p>[other instructions]...</p>

      <div style={{height:'10px'}}/>
      <h2>High Quality</h2>
      <p>If the quality is high and you withdraw before stage 3, then your payoff is {D.toFixed(2)}</p>
      <p>If the quality is high and you hold until stage 3, then your payoff is {RH.toFixed(2)}</p>

      <div style={{height:'10px'}}/>
      <h2>Low Quality: You Withdraw in Stage 1</h2>
      <p>
        If the quality is low and you withdraw during stage 1, 
        then your payoff is given by the following table:
      </p>
      <Table1 treatment={treatment}/>

      <div style={{height:'10px'}}/>
      <h2>Low Quality: You Withdraw in Stage 2</h2>
      <p> 
        If the quality is low and you withdraw during stage 2, 
        but more than {threshold} people withdrew in stage 1,
        then your payoff is 0.
      </p>
      <p> 
        Otherwise, if the quality is low and you withdraw during stage 2,
        then your payoff is given by the following tables:
      </p>
      {[...Array(threshold)].map((_, n1) => (
        <Fragment key={n1}>
          <div style={{height: '3px'}}/>
          <Table2 treatment={treatment} n1={n1}/>
        </Fragment>
      ))}

      <div style={{height:'10px'}}/>
      <h2>Low Quality: You Hold Until Stage 3</h2>
      <p>
        If the quality is low and you hold until stage 3, 
        then your payoff is given by the following table:
      </p>
      <Table3 treatment={treatment} />
      
      <div style={{height:'10px'}}/>
      <p>...[other instructions]</p>
    </div>
  )
}
