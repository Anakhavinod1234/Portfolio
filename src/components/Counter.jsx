import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // Multiply by 5
  const multiplication = count * 5;

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  function increment() {
    if (count < 20) {
      setCount(count + 1);
    }
  }

  function decrement() {
    if (count !== 0) {
      setCount(count - 1);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-800 flex items-center justify-center">

      <div className="w-[450px] p-14 rounded-3xl bg-white/10 backdrop-blur-md shadow-2xl text-center">

        {/* Count */}
        <h1 className="text-[120px] font-extrabold text-white mb-6">
          {count}
        </h1>

        {/* Multiplication */}
        <h2 className="text-3xl font-bold text-sky-400 mb-10">
          {count} × 5 = {multiplication}
        </h2>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">

          <button
            onClick={increment}
            className="px-7 py-4 bg-white text-slate-900 text-2xl font-bold rounded-xl transition duration-300 hover:scale-105 hover:bg-slate-200"
          >
            Increment
          </button>

          <button
            onClick={decrement}
            className="px-7 py-4 bg-white text-slate-900 text-2xl font-bold rounded-xl transition duration-300 hover:scale-105 hover:bg-slate-200"
          >
            Decrement
          </button>

          <button
            onClick={() => setCount(0)}
            className="px-7 py-4 bg-white text-slate-900 text-2xl font-bold rounded-xl transition duration-300 hover:scale-105 hover:bg-slate-200"
          >
            Reset
          </button>

        </div>
      </div>
    </div>
  );
}

export default Counter;
