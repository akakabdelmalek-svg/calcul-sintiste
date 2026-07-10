import "./App.css";
import { useState } from "react";
import { evaluate } from "mathjs"; // npm install mathjs

export default function Calculator() {
  const [display, setDisplay] = useState("");
  const [ans, setAns] = useState("");
  const [history, setHistory] = useState([]);
  const [degMode, setDegMode] = useState(true);

  const insert = (val) => setDisplay((d) => d + val);

  const calculate = () => {
    if (display.trim() === "") return;
    try {
      let expr = display;
      if (degMode) {
        expr = expr.replace(/sin\(([^)]+)\)/g, (_, v) => `sin(${(Math.PI / 180) * evaluate(v)})`);
        expr = expr.replace(/cos\(([^)]+)\)/g, (_, v) => `cos(${(Math.PI / 180) * evaluate(v)})`);
        expr = expr.replace(/tan\(([^)]+)\)/g, (_, v) => `tan(${(Math.PI / 180) * evaluate(v)})`);
      }
      const result = evaluate(expr);
      const formatted = Number(result.toFixed(8));
      setAns(formatted);
      setDisplay(String(formatted));
      setHistory((h) => [...h, `${expr} = ${formatted}`]);
    } catch {
      setDisplay("Erreur");
      setTimeout(() => setDisplay(""), 900);
    }
  };

  const handleClickValue = (value) => {
    switch (value) {
      case "C":
        setDisplay("");
        break;
      case "BACK":
        setDisplay((d) => d.slice(0, -1));
        break;
      case "=":
        calculate();
        break;
      case "Ans":
        insert(String(ans));
        break;
      case "PI":
        insert(String(Math.PI.toFixed(5)));
        break;
      default:
        insert(value);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") setDisplay((d) => d.slice(0, -1));
  };

  return (
    <div className="calculator">
      <div className="top-row">
        <div className="mode" onClick={() => setDegMode(!degMode)}>
          <span className="mode-pill">{degMode ? "DEG" : "RAD"}</span>
          <span className="mode-pill">Float</span>
        </div>
      </div>

      <div className="display">
        <input
          type="text"
          value={display}
          placeholder="0"
          onChange={(e) => setDisplay(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled
        />
      </div>

      {/* Specials grouped on top; numbers and operators at bottom */}
      <div className="buttons-grid-compact">
        <div className="spec-top">
          <button className="btn special clear" onClick={() => handleClickValue("C")}>C</button>
          <button className="btn special back" onClick={() => handleClickValue("BACK")}>←</button>
          <button className="btn special" onClick={() => handleClickValue("Ans")}>Ans</button>
          <button className="btn special" onClick={() => handleClickValue("PI")}>π</button>

          <button className="btn special" onClick={() => handleClickValue("sin(")}>sin</button>
          <button className="btn special" onClick={() => handleClickValue("cos(")}>cos</button>
          <button className="btn special" onClick={() => handleClickValue("tan(")}>tan</button>
          <button className="btn special" onClick={() => handleClickValue("sqrt(")}>√</button>

          <button className="btn special" onClick={() => handleClickValue("^2")}>x²</button>
          <button className="btn special" onClick={() => handleClickValue("log(")}>log</button>
          <button className="btn special" onClick={() => handleClickValue("exp(")}>exp</button>
          <button className="btn special" onClick={() => handleClickValue("!")}>!</button>
        </div>

        <div className="bottom-grid">
          {/* row 1 */}
          <button className="btn" onClick={() => handleClickValue("7")}>7</button>
          <button className="btn" onClick={() => handleClickValue("8")}>8</button>
          <button className="btn" onClick={() => handleClickValue("9")}>9</button>
          <button className="btn special" onClick={() => handleClickValue("/")}>÷</button>

          {/* row 2 */}
          <button className="btn" onClick={() => handleClickValue("4")}>4</button>
          <button className="btn" onClick={() => handleClickValue("5")}>5</button>
          <button className="btn" onClick={() => handleClickValue("6")}>6</button>
          <button className="btn special" onClick={() => handleClickValue("*")}>×</button>

          {/* row 3 */}
          <button className="btn" onClick={() => handleClickValue("1")}>1</button>
          <button className="btn" onClick={() => handleClickValue("2")}>2</button>
          <button className="btn" onClick={() => handleClickValue("3")}>3</button>
          <button className="btn special" onClick={() => handleClickValue("-")}>−</button>

          {/* row 4 */}
          <button className="btn" onClick={() => handleClickValue("0")}>0</button>
          <button className="btn" onClick={() => handleClickValue(".")}>.</button>
          <button className="btn special" onClick={() => handleClickValue("=")}>=</button>
          <button className="btn special" onClick={() => handleClickValue("+")}>+</button>
        </div>
      </div>

      <div className="history">
        <h4>Historique</h4>
        <ul>
          {history.length === 0 ? (
            <li className="empty">Aucun calcul</li>
          ) : (
            history.slice().reverse().map((item, i) => <li key={i}>{item}</li>)
          )}
        </ul>
      </div>
    </div>
  );
}
