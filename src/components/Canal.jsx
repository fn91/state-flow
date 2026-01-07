

const Canal = ({ children }) => {
  // Este log es fundamental para nuestra auditoría de rendimiento
  console.log("🟡 Renderizando Canal");

  return (
    <div className="bridge-container">
      <header className="bridge-header">
        <h4>Puente: Componente Canal</h4>
        <p>Estado: Estático (No consume Contexto)</p>
      </header>
      
      <main className="bridge-content">
        {/* Aquí es donde se inyectará el Receptor */}
        {children}
      </main>

      <style jsx>{`
        .bridge-container {
          border: 2px dashed #646cff;
          padding: 20px;
          margin: 20px 0;
          border-radius: 12px;
          background-color: rgba(100, 108, 255, 0.05);
        }
        .bridge-header {
          border-bottom: 1px solid #646cff;
          margin-bottom: 15px;
        }
      `}</style>
    </div>
  );
};

export default Canal;