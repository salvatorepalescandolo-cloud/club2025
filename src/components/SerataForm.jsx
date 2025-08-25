import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SerataForm({ onAggiungi }) {
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome) return alert("Inserisci il nome della serata");
    onAggiungi({ nome, data });
    navigate("/");
  };

  return (
    <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", maxWidth: "400px", margin: "0 auto" }}>
      <h1 style={{ color: "#333" }}>Crea Serata</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome serata" style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }} />
        <input type="date" value={data} onChange={(e) => setData(e.target.value)} style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }} />
        <button type="submit" style={{ padding: "10px", backgroundColor: "#52c41a", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>Crea Serata</button>
      </form>
    </div>
  );
}
