import { useState } from "react";

export default function ProgressBar() {
  const [progress, setProgress] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <div 
        style={{
          height: "20px",
          width: "300px",
          background: "#ccc",
          borderRadius: "5px"
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "green",
            borderRadius: "5px"
          }}
        ></div>
      </div>

      <button onClick={() => setProgress(progress + 10)}>Increase</button>
      <button onClick={() => setProgress(progress - 10)}>Decrease</button>
    </div>
  );
}
