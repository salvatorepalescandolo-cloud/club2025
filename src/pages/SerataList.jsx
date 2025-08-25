import React from "react";
import { Link } from "react-router-dom";

export default function SerataList({ serate, onDelete }) {
  return (
    <div>
      <h1 style={{ color: "#333" }}>Lista Serate</h1>
      {serate.length === 0 ? (
        <p style={{ color: "#777" }}>Nessuna serata creata.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {serate.map((s) => (
            <div key={s.id} style={{ padding: "15px", borderRadius: "12px", backgroundColor: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <Link to={`/serata/${s.id}`} style={{ fontWeight: "bold", fontSize: "1.1rem", textDecoration: "none", color: "#1890ff" }}>{s.nome}</Link>
                <p style={{ margin: "5px 0" }}>Data: {s.data || "-"}</p>
                <p style={{ margin: "5px 0" }}>Tavoli: {s.tavoli.length} | Clienti: {s.clienti.length}</p>
              </div>
              <button onClick={() => onDelete(s.id)} style={{ backgroundColor: "#ff4d4f", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" }}>Elimina</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
