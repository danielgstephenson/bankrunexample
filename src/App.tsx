import './App.css';
import { useState } from 'react';
import { Decisions } from './components/Decisions';
import { Instructions } from './components/Instructions';
import { getTreatment } from './components/Treatment';
import { chooseOtherCounts } from './components/Counts';

function App() {
  // Define state to track which view is active
  const [activeView, setActiveView] = useState('instructions');
  const [quality, setQuality] = useState(() => {
    return Math.random() < 0.5 ? 'low' : 'high'
  });
  const [stage, setStage] = useState(1);
  const [action, setAction] = useState(3);
  const treatment = getTreatment()
  const [otherCounts, setOtherCounts] = useState(() => {
    return chooseOtherCounts(treatment.n)
  })

  const advance = (action: number) => {
    setAction(action)
    if(stage === 1) {
      setStage(2)
    } else if (stage === 2) {
      setStage(3)
    } else {
      setStage(1)
      setAction(3)
      setQuality(Math.random() < 0.5 ? 'low' : 'high')
      setOtherCounts(chooseOtherCounts(treatment.n))
    }
  }

  const navBar = () => {
    const style = {background: 'hwb(205 20% 60%)'}
    return (
      <nav className="top-bar">
        <button style={style} onClick={() => setActiveView('instructions')}>Instructions</button>
        <button style={style} onClick={() => setActiveView('informed')}>Informed</button>
        <button style={style} onClick={() => setActiveView('uninformed')}>Uninfomed</button>
      </nav>
    )
  }

  const renderView = () => {
    switch(activeView) {
      case 'informed': 
        return <Decisions informed={true} treatment={treatment} quality={quality} stage={stage} action={action} otherCounts={otherCounts} advance={advance}/>;
      case 'uninformed': 
        return <Decisions informed={false} treatment={treatment} quality={quality} stage={stage} action={action} otherCounts={otherCounts} advance={advance}/>;
      default: 
        return <Instructions treatment={treatment} />
    }
  }

  return (
    <div className="container">
      {navBar()}
      {renderView()}
    </div>
  );
}

export default App;