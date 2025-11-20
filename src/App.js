import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Clock update every 1 second
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.clock}>{time.toLocaleTimeString()}</h1>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#111",
  },
  clock: {
    color: "#00ffea",
    fontSize: "60px",
    fontFamily: "monospace",
  },
};

export default App;
import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Clock update every 1 second
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.clock}>{time.toLocaleTimeString()}</h1>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#111",
  },
  clock: {
    color: "#00ffea",
    fontSize: "60px",
    fontFamily: "monospace",
  },
};

export default App;
