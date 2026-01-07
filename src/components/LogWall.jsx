import { useContext } from 'react';
import { StateContext } from '../context/StateContext';

const LogWall = () => {
  // 1. Extrae 'history' del contexto
  const { history } = useContext(StateContext);

  return (
    <div className="log-wall">
      <h3>Historial de Flujo</h3>
      <div className="log-container">
        {history.length === 0 ? (
          <p className='log-entry'>No hay registros todavía...</p>
        ) : (
          history.map((item, index) => (
            // Pista: Usa el index como key solo si el contenido no es único
            <div key={index} className="log-entry">
              <span className="timestamp">{new Date().toLocaleTimeString()}</span>
              <span className="message">{item}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LogWall;