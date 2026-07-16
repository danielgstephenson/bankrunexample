import { useState } from 'react';
import './App.css';
import { Decisions } from './components/Decisions';
import { Instructions } from './components/Instructions';
import { getTreatment } from './components/Treatment';

function App() {
  // Define state to track which view is active
  const [activeView, setActiveView] = useState('instructions');
  const [quality] = useState(() => {
    return Math.random() < 0.5 ? 'low' : 'high'
  });
  const treatment = getTreatment()

  const navBar = () => {
    return (
      <nav className="top-bar">
        <button onClick={() => setActiveView('instructions')}>Instructions</button>
        <button onClick={() => setActiveView('informed')}>Informed</button>
        <button onClick={() => setActiveView('uninformed')}>Uninfomed</button>
      </nav>
    )
  }

  const renderView = () => {
    switch(activeView) {
      case 'informed': 
        return <Decisions informed={true} quality={quality}/>;
      case 'uninformed': 
        return <Decisions informed={false} quality={quality}/>;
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