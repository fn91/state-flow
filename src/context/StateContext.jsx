import { createContext, useState } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const StateContext = createContext(null);

export const StateProvider = ({ children }) => {
  const [flowData, setFlowData] = useState("");
  const [history, setHistory] = useState([]);

  const updateFlow = (newData) => {
    setFlowData(newData);
    if (newData.trim() !== "") {
      setHistory(prev => [newData, ...prev].slice(0, 5));
    }
  };

  const resetFlow = () => {
    setFlowData("");
    setHistory([]);
  };

  return (
    <StateContext.Provider value={{ flowData, history, updateFlow, resetFlow }}>
      {children}
    </StateContext.Provider>
  );
};

