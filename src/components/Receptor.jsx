import { useContext, useEffect, useState } from 'react';
import { StateContext } from '../context/StateContext';

const Receptor = () => {
  const context = useContext(StateContext);
  const [isActive, setIsActive] = useState(false);
  const flowData = context ? context.flowData : "";

  useEffect(() => {
    if (!flowData) return;

    // Evitamos el renderizado síncrono en cascada
    const startAnim = setTimeout(() => setIsActive(true), 10);
    const endAnim = setTimeout(() => setIsActive(false), 500);

    return () => {
      clearTimeout(startAnim);
      clearTimeout(endAnim);
    };
  }, [flowData]);

  if (!context) return null;

  return (
    <div className={`card receptor ${isActive ? 'receptor-active' : ''}`}>
      <div className="status-dot"></div>
      <h3>Punto B: Receptor</h3>
      <div className="display-area" aria-live="polite">
        <strong>{flowData || "Esperando señal..."}</strong>
      </div>
    </div>
  );
};

export default Receptor;