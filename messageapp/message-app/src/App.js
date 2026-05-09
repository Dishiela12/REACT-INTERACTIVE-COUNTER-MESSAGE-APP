import React, { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div className="container">
      <h1>Interactive Counter & Message App</h1>
      <h3>ITPS205 Finals Hands On Quiz 2</h3>
      <h4>By: Dishiela Ingrid M. Camunag</h4>
      <h5>BSIT-2A</h5>

      <h2 className="counter">{count}</h2>

      <div className="buttons">
        <button
          className="UP"
          onClick={() => setCount(count + 1)}
        >
          UP
        </button>

        <button
          className="RESET"
          onClick={() => setCount(0)}
        >
          RESET
        </button>

        <button
          className="DOWN"
          onClick={() => setCount(count - 1)}
        >
          DOWN
        </button>
      </div>

      {count >= 5 && (
        <h3 className="goal">Goal Reached!</h3>
      )}

      <input
        type="text"
        placeholder="Please type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <p className="message">
        Your Message: {message}
      </p>
    </div>
  );
}

export default App;