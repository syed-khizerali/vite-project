// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false); // NEW: controls visibility

  // Handle button click
  const handleClick = (value) => {
    setInput(input + value);
  };

  // Clear all inputs
  const handleClear = () => {
    setInput("");
    setResult("");
  };

  // Delete last character
  const handleBackspace = () => {
    setInput(input.slice(0, -1));
  };

  // Evaluate expression
  const handleCalculate = () => {
    try {
      const res = eval(input).toString();
      setResult(res);
      setHistory([...history, `${input} = ${res}`]);
    } catch {
      setResult("Error");
    }
  };

  // Clear history
  const handleClearHistory = () => {
    setHistory([]);
  };

  // Toggle history panel visibility
  const toggleHistory = () => {
    setShowHistory(!showHistory);
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="display">
          <div className="input">{input || "0"}</div>
          <div className="result">{result}</div>
        </div>

        <div className="buttons">
          <button onClick={handleClear}>C</button>
          <button onClick={handleBackspace}>⌫</button>
          <button onClick={() => handleClick("%")}>%</button>
          <button onClick={() => handleClick("/")}>÷</button>

          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("*")}>×</button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("-")}>−</button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button onClick={() => handleClick("+")}>+</button>

          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>
          <button className="equals" onClick={handleCalculate}>
            =
          </button>
        </div>

        {/* Toggle button */}
        <button className="toggle-history" onClick={toggleHistory}>
          {showHistory ? "Hide History" : "Show History"}
        </button>
      </div>

      {/* History Panel (conditionally shown) */}
      {showHistory && (
        <div className="history-panel">
          <div className="history-header">
            <h3>History</h3>
            <button onClick={handleClearHistory}>Clear</button>
          </div>
          <ul>
            {history.length === 0 ? (
              <li>No history yet</li>
            ) : (
              history.map((item, index) => <li key={index}>{item}</li>)
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;


