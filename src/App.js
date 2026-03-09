import "./styles.css";
import { useState } from "react";

export default function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(0);
  function handleInput() {
    const cleanNumber = number.replace(/[.,]/g, "");
    const reversedNumber = Number(cleanNumber.split("").reverse().join(""));

    setResult(Math.abs(Number(cleanNumber) - reversedNumber));
  }

  return (
    <div className="App">
      <div>
        Number:{" "}
        <input value={number} onChange={(e) => setNumber(e.target.value)} />
        <button onClick={handleInput}>Submit</button>
      </div>
      <div>Result: {result}</div>
    </div>
  );
}
