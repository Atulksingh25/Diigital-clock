import { useState } from "react";

const emojis = ["😀", "😁", "😂", "😍", "😎", "🤔", "😡"];

export default function EmojiPicker() {
  const [selected, setSelected] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h3>Selected Emoji: {selected}</h3>

      {emojis.map((e, i) => (
        <button key={i} onClick={() => setSelected(e)} style={{ fontSize: 24 }}>
          {e}
        </button>
      ))}
    </div>
  );
}
