import React, { useState } from "react";

function FormReserva({ onSubmit }) {
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [comensales, setComensales] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ fecha, hora, comensales });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Fecha:</label>
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
      <label>Hora:</label>
      <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
      <label>Comensales:</label>
      <input type="number" value={comensales} onChange={(e) => setComensales(e.target.value)} />
      <button type="submit">Reservar</button>
    </form>
  );
}

export default FormReserva;