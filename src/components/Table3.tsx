import type { Treatment } from "./Treatment";

export type Table3Props = {
  treatment: Treatment
}

export function Table3({ treatment } : Table3Props) {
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
  type column = {n12: number, payoff: number}
  const tableData: column[] = []
  for(const i of Array(n).keys()) {
    const n12 = i
    const w12 = n12/n
    const payoff = w12 > lambda*RL/D ? 0 : (RL - w12*D/lambda)/(1-w12) 
    tableData.push({n12, payoff})
  }
  return (
    <div style={styles.table}>
      <div style={{...styles.column, ...styles.headerColumn}}>
          <div style={{...styles.cell, textAlign: 'right'}}>Total Withdrawals:</div>
          <div style={{...styles.cell, textAlign: 'right'}}>Your Payoff:</div>
      </div>
      {tableData.map((column) => (
        <div key={column.n12} style={styles.column}>
          <div style={styles.cell}>{column.n12}</div>
          <div style={styles.cell}>{column.payoff.toFixed(2)}</div>
        </div>
      ))}
    </div>
  )
}