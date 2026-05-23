import React, { useState } from "react";
import "./App.css";

function App() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className={`container ${isOn ? "light-on" : "light-off"}`}>
      <div className="bulb">
        {isOn ? "💡" : "🌑"}
      </div>

      <button onClick={() => setIsOn(!isOn)}>
        Turn {isOn ? "Off" : "On"}
      </button>
    </div>
  );
}

export default App;