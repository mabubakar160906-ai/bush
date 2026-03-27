import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <h1 className="counter">{count}</h1>
      <h2 className="heading">Tasbeeh Counter</h2>

      <div className="button-group">
        <button className="count-btn" onClick={increaseCount}>
          Count
        </button>

        <button className="reset-btn" onClick={resetCount}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;