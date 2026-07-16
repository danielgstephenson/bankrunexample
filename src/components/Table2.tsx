import type { Treatment } from "./Treatment";

export type Table2Props = {
  n1: number,
  treatment: Treatment
}

export function Table2({ n1, treatment } : Table2Props) {
  const n = treatment.n
  const D = treatment.D
  const lambda = treatment.lambda
  const RL = treatment.RL
  const styles = {
    table: {
      display: 'flex',
      width: 'auto',
      flexDirection: 'row',
      overflow: 'hidden',
      alignItems: 'center', 
      justifyContent: 'center',
      marginRight: 'auto'
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
      borderBottom: '1px solid #eee',
      backgroundColor: '#fff',
    },
    headerColumn: {
      backgroundColor: '#f4f4f4',
      fontWeight: 'bold',
    },
    cell: {
      flex: 1,
      textAlign: 'center',
      padding: '8px 10px',
      border: '1px solid #ddd',
    },
  } as const
  type column = {n2: number, payoff: number}
  const tableData: column[] = []
  for(const i of Array(n-n1).keys()) {
    const w1 = n1/n
    const n2 = i+1
    const w2 = n2/n
    if (w1 > lambda*RL/D) {
      tableData.push({n2, payoff: 0})
      continue
    }
    if (w1 + w2 > lambda*RL/D) {
      tableData.push({n2, payoff: (lambda*RL - w1*D) / w2})
      continue
    }
    tableData.push({n2, payoff: D})
  }
  return (
    <div style={styles.table}>
      <div style={{...styles.column, ...styles.headerColumn}}>
        
          <div style={{...styles.cell, textAlign: 'right'}}>Stage 1 Withdrawals:</div>
          <div style={{...styles.cell, textAlign: 'right'}}>Stage 2 Withdrawals:</div>
          <div style={{...styles.cell, textAlign: 'right'}}>Your Payoff:</div>
      </div>
      {tableData.map((column) => (
        <div key={column.n2} style={styles.column}>
          
          <div style={styles.cell}>{n1}</div>
          <div style={styles.cell}>{column.n2}</div>
          <div style={styles.cell}>{column.payoff.toFixed(2)}</div>
        </div>
      ))}
    </div>
  )
}