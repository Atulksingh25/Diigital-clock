import React from "react";
import Weather from "./Weather";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🌤 Weather App</h1>
      <Weather />
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial",
    padding: "40px",
  },
  heading: {
    marginBottom: "20px",
  },
};

export default App;
