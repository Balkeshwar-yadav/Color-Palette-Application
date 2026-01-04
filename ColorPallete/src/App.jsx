import React, { useState } from "react";
import "./App.css";

const generateRandomColor = () => {
  return (
    "#" +
    Math.floor(Math.random() * 1677725)
      .toString(16)
      .padStart(6, "0")
  );
};

const App = () => {
  const [colors, setColors] = useState(
    Array.from({ length: 5 }, generateRandomColor)
  );

  const regenerateColors = () => {
    setColors(Array.from({ length: 5 }, generateRandomColor));
  };

  const clipToClipboard = (color) => {
    navigator.clipboard.writeText(color);
    alert(`copied ${color}`);
  };

  return (
    <div className="App">
      <h1>Color Palette</h1>
      <div className="palette">
        {colors.map((color, index) => (
          <div
            key={index}
            style={{ backgroundColor: color }}
            className="color-block"
            onClick={() => clipToClipboard(color)}>
            <p>{color}</p>
          </div>
        ))}
      </div>
      <button onClick={regenerateColors}>Generate New Palette</button>
    </div>
  );
};

export default App;
