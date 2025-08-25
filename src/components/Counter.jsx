import { useState } from "react";
import "../index.css"; 

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h1 className="counter-title">Gestor de Tareas</h1>
      <h2 className="counter-value">Mi contador: {count}</h2>
      <div className="counter-buttons">
        <button className="btn btn-decrement" onClick={decrement}>
          ➖ Decrementar
        </button>
        <button className="btn btn-reset" onClick={reset}>
          🔄 Reiniciar
        </button>
        <button className="btn btn-increment" onClick={increment}>
          ➕ Incrementar
        </button>
      </div>
    </div>
  );
}

export default Counter;
