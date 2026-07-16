import { CircleIcon } from "./CircleIcon";

export type DecisionsProps = {
  informed: boolean
  quality: string
}

export function Decisions({ informed, quality } : DecisionsProps) {
  return (
    <div className="decisions">
      <h1>Decisions</h1>
      { informed ? (
        <p>The quality is {quality}</p>
      ) : (
        <p>You are uninfomed.</p>
      )}
      <CircleIcon></CircleIcon>
    </div>
  )
}
