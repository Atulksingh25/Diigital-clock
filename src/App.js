import { useState } from "react";

export default function App() {
  const [movie, setMovie] = useState("");
  const [name, setName] = useState("");
  const [tickets, setTickets] = useState(1);
  const [bookings, setBookings] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBooking = {
      id: Date.now(),
      movie,
      name,
      tickets
    };

    setBookings([...bookings, newBooking]);

    setMovie("");
    setName("");
    setTickets(1);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>🎬 Movie Booking App</h2>

      {/* Booking Form */}
      <form onSubmit={handleSubmit}>
        <label> Select Movie: </label>
        <select
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
          required
        >
          <option value="">Choose Movie</option>
          <option value="Avengers">Avengers</option>
          <option value="KGF 2">KGF 2</option>
          <option value="Interstellar">Interstellar</option>
          <option value="RRR">RRR</option>
        </select>

        <br /><br />

        <label>Your Name: </label>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <label>No. of Tickets: </label>
        <input
          type="number"
          min="1"
          value={tickets}
          onChange={(e) => setTickets(Number(e.target.value))}
        />

        <br /><br />

        <button type="submit">Book Now</button>
      </form>

      <hr />

      {/* Booking List */}
      <h3>📄 Your Bookings</h3>

      {bookings.length === 0 && <p>No bookings yet...</p>}

      {bookings.map((b) => (
        <div key={b.id} style={{ marginBottom: "10px", border: "1px solid #ccc", padding: "10px" }}>
          <p><strong>Movie:</strong> {b.movie}</p>
          <p><strong>Name:</strong> {b.name}</p>
          <p><strong>Tickets:</strong> {b.tickets}</p>
        </div>
      ))}
    </div>
  );
}
// Exports the App component to be used in other files (e.g., index.js)