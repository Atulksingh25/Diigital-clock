import React, { useState } from "react";

const quotes = [
  "Believe you can and you're halfway there.",
  "Every moment is a fresh beginning.",
  "Turn your wounds into wisdom.",
  "The future depends on what you do today.",
  "Stay hungry, stay foolish.",
  "Dream it. Wish it. Do it.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
];

function Quote() {
  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={styles.box}>
      <p style={styles.quote}>{quote}</p>
      <button onClick={generateQuote} style={styles.button}>
        New Quote
      </button>
    </div>
  );
}

const styles = {
  box: {
    width: "400px",
    margin: "auto",
    padding: "20px",
    background: "#f4f4f4",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  quote: {
    fontSize: "20px",
    marginBottom: "20px",
    fontStyle: "italic",
  },
  button: {
    padding: "10px 18px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Quote;
