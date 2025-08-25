import { useState, useEffect } from "react";
import '../index.css';

function Counter() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("count");
    return savedCount ? parseInt(savedCount) : 0;
  });

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  return (
    <div className="counter-container">
      <h1 className="counter-title"> Mi Contador</h1>
      <p className="counter-value">{count}</p>
      <div className="counter-buttons">
        <button onClick={() => setCount(count - 1)}>Decrementar</button>
        <button onClick={() => setCount(0)}>Reiniciar</button>
        <button onClick={() => setCount(count + 1)}>Incrementar</button>
      </div>
    </div>
  );
}

export default Counter;
