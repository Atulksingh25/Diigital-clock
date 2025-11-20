import React, { useState } from 'react';

function ColorChanger() {
  // Declare a state variable 'backgroundColor' and a function 'setBackgroundColor' to update it.
  // Initialize the background color to a default value (e.g., 'lightblue').
  const [backgroundColor, setBackgroundColor] = useState('lightblue');

  // Function to handle changing the background color
  const handleChangeColor = (newColor) => {
    setBackgroundColor(newColor);
  };

  return (
    <div style={{ backgroundColor: backgroundColor, padding: '20px', minHeight: '100vh' }}>
      <h1>Color Changer Example</h1>
      <p>Click the buttons below to change the background color.</p>

      <button onClick={() => handleChangeColor('lightcoral')}>Change to Coral</button>
      <button onClick={() => handleChangeColor('lightgreen')}>Change to Green</button>
      <button onClick={() => handleChangeColor('lightskyblue')}>Change to Sky Blue</button>
      <button onClick={() => handleChangeColor('#FFD700')}>Change to Gold (Hex)</button>
    </div>
  );
}

export default ColorChanger;