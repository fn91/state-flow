import { useContext } from 'react';
import { StateContext } from '../context/StateContext';
const ResetButton = () => {
  const { resetFlow } = useContext(StateContext);

  return (
    <button className="btn-reset" onClick={resetFlow}>
      Reiniciar Sistema (Clear State)
    </button>
  );
};

export default ResetButton;