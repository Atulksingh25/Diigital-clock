import React from "react";
import Quote from "./Quote";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>✨ Random Quote Generator</h1>
      <Quote />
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
    color: "#333",
    marginBottom: "20px",
  },
};

export default App;
