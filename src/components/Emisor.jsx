import { useContext } from 'react';
import { StateContext } from '../context/StateContext';

const Emisor = () => {
  const { updateFlow, flowData } = useContext(StateContext);

  return (
    <div className="card">
      <h3>Punto A: Emisor</h3>
      <input 
        type="text" 
        value={flowData} // Controlamos el input con el estado global
        onChange={(e) => updateFlow(e.target.value)} 
        placeholder="Escribe algo..."
        className="main-input"
      />
    </div>
  );
};

export default Emisor;