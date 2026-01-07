import Emisor from './components/Emisor';
import Receptor from './components/Receptor';
import Canal from './components/Canal';
import LogWall from './components/LogWall';
import ResetButton from './components/ResetButton';
import './styles/App.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1 className="main-title">StateFlow v1.0</h1>
        <p className="subtitle">Visualizador de flujo de estado en tiempo real</p>
      </header>

      <div className="flow-grid">
        <Emisor />
        
        <Canal>
          <Receptor />
        </Canal>
      </div>

      <div className="control-panel">
        <ResetButton />
        <LogWall />
      </div>
    </div>
  );
}

export default App;