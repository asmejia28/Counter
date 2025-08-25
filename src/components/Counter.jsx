import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("count");
    return savedCount ? parseInt(savedCount) : 0;
  });

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  return (
<div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-[400px] text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Mi Contador</h1>
        <p className="text-5xl font-regular text-gray-600 mb-8">{count}</p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setCount(count - 1)}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
          >
            Decrementar
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition"
          >
            Reiniciar
          </button>
          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
          >
            Incrementar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
