import React, { useState } from "react";

export default function ClienteList({ clienti, aggiornaSerata }) {
  const [nuovoNome, setNuovoNome] = useState("");
  const [nuovoSesso, setNuovoSesso] = useState("M");
  const [nuovoNumeroPersone, setNuovoNumeroPersone] = useState(1);
  const [nuovaQuota, setNuovaQuota] = useState(30);
  const [nuovoMinorenne, setNuovoMinorenne] = useState(false);

  const aggiungiCliente = () => {
    if (!nuovoNome.trim()) return alert("Inserisci un nome valido");
    if (nuovoMinorenne) alert(`${nuovoNome} è minorenne!`);

    const nuovoCliente = {
      id: Date.now(),
      nome: nuovoNome,
      sesso: nuovoSesso,
      numeroPersone: parseInt(nuovoNumeroPersone) || 1,
      quota: parseInt(nuovaQuota) || 0,
      minorenne: nuovoMinorenne,
    };

    aggiornaSerata({ clienti: [...clienti, nuovoCliente] });

    setNuovoNome(""); 
    setNuovoSesso("M"); 
    setNuovoNumeroPersone(1);
    setNuovaQuota(30); 
    setNuovoMinorenne(false);
  };

  const eliminaCliente = (id) => {
    if (!window.confirm("Vuoi eliminare questo cliente?")) return;
    aggiornaSerata({ clienti: clienti.filter(c => c.id !== id) });
  };

  const aggiornaCliente = (id, campo, valore) => {
    const nuoviClienti = clienti.map(c => {
      if (c.id !== id) return c;
      if (campo === "minorenne" && valore) alert(`${c.nome} è minorenne!`);
      return {
        ...c,
        [campo]:
          campo === "numeroPersone" || campo === "quota" ? parseInt(valore) || 0 :
          campo === "minorenne" ? valore : valore,
      };
    });
    aggiornaSerata({ clienti: nuoviClienti });
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2 style={{ color: "#333", marginBottom: "10px" }}>Clienti</h2>

      {/* Form nuovo cliente */}
      <div style={{ backgroundColor: "#fff", padding: "15px", borderRadius: "12px", boxShadow: "0 3px 10px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
        <h3 style={{ marginBottom: "10px" }}>Aggiungi Cliente</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <input 
            type="text" 
            value={nuovoNome} 
            onChange={e => setNuovoNome(e.target.value)} 
            placeholder="Nome" 
            style={{ padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }} 
          />
          <select 
            value={nuovoSesso} 
            onChange={e => setNuovoSesso(e.target.value)} 
            style={{ padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            <option value="M">M</option>
            <option value="F">F</option>
          </select>
          <input 
            type="number" 
            value={nuovoNumeroPersone} 
            onChange={e => setNuovoNumeroPersone(e.target.value)} 
            placeholder="Persone" 
            min="1"
            style={{ width: "60px", padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }} 
          />
          <input 
            type="number" 
            value={nuovaQuota} 
            onChange={e => setNuovaQuota(e.target.value)} 
            placeholder="Quota" 
            min="0"
            style={{ width: "60px", padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }} 
          />
          <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            Minorenne
            <input type="checkbox" checked={nuovoMinorenne} onChange={e => setNuovoMinorenne(e.target.checked)} />
          </label>
          <button 
            onClick={aggiungiCliente} 
            style={{ padding: "8px 12px", backgroundColor: "#52c41a", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}
          >
            Aggiungi
          </button>
        </div>
      </div>

      {/* Lista clienti */}
      {clienti.length === 0 ? (
        <p style={{ color: "#777" }}>Nessun cliente inserito</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {clienti.map(c => (
            <div key={c.id} style={{ backgroundColor: "#fff", padding: "12px", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", gap: "8px" }}>
              <input type="text" value={c.nome} onChange={e => aggiornaCliente(c.id, "nome", e.target.value)} style={{ padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }} />
              <select value={c.sesso} onChange={e => aggiornaCliente(c.id, "sesso", e.target.value)} style={{ padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }}>
                <option value="M">M</option>
                <option value="F">F</option>
              </select>
              <input type="number" value={c.numeroPersone} min="1" onChange={e => aggiornaCliente(c.id, "numeroPersone", e.target.value)} style={{ width: "50px", padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }} />
              <input type="number" value={c.quota} min="0" onChange={e => aggiornaCliente(c.id, "quota", e.target.value)} style={{ width: "50px", padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }} />
              <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                Minorenne
                <input type="checkbox" checked={c.minorenne || false} onChange={e => aggiornaCliente(c.id, "minorenne", e.target.checked)} />
              </label>
              <button onClick={() => eliminaCliente(c.id)} style={{ backgroundColor: "#ff4d4f", color: "#fff", border: "none", borderRadius: "6px", padding: "6px 10px", cursor: "pointer" }}>Elimina</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
