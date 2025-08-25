import React from "react";

export default function SerataCard({ serata, onDelete }) {
  if (!serata) return null;

  return (
    <div className="serata-card">
      <h2>{serata.nome}</h2>
      <p>Data: {serata.data || "-"}</p>
      <p>Tavoli: {(serata.tavoli || []).length}</p>
      <p>Clienti: {(serata.clienti || []).length}</p>
      <button className="btn danger" onClick={() => onDelete && onDelete(serata.id)}>
        Elimina
      </button>
    </div>
  );
}
