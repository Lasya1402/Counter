import { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2 className="count">Count: {count}</h2>

      <div className="buttons">
        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button 
          onClick={() => setCount(count - 1)} 
          disabled={count === 0}
        >
          Decrease
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
