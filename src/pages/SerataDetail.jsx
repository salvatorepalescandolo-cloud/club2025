import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TavoloList from "../components/TavoloList";
import ClienteList from "../components/ClienteList";

export default function SerataDetail({ serate, setSerate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [serata, setSerata] = useState(null);
  const [nuovoTavoloTipo, setNuovoTavoloTipo] = useState("garden");

  useEffect(() => {
    const s = serate.find(s => s.id === parseInt(id));
    if (!s) return navigate("/");
    setSerata(s);
  }, [id, serate, navigate]);

  if (!serata) return <p>Caricamento...</p>;

  const aggiornaSerata = (nuovaSerata) => {
    setSerate(serate.map(s => (s.id === serata.id ? { ...s, ...nuovaSerata } : s)));
    setSerata({ ...serata, ...nuovaSerata });
  };

  const aggiungiTavolo = () => {
    const nuovoTavolo = { id: Date.now(), tipo: nuovoTavoloTipo, clienti: [], totale: 0, open: true };
    aggiornaSerata({ tavoli: [...serata.tavoli, nuovoTavolo] });
  };

  const smistaClienti = () => {
    const tavoliTipi = { garden: 300, pista: 300, "zona F": 350, "prive C": 500, "prive D": 600 };
    let nuoviTavoli = serata.tavoli.map(t => ({ ...t, clienti: [] }));
    let clientiNonAssegnati = [...serata.clienti];

    clientiNonAssegnati.forEach(c => {
      let tavolo = nuoviTavoli.find(t => t.tipo === nuovoTavoloTipo && t.clienti.reduce((sum, cl) => sum + (cl.numeroPersone || 1), 0) + (c.numeroPersone || 1) <= 12);
      if (!tavolo) {
        tavolo = { id: Date.now() + Math.random(), tipo: nuovoTavoloTipo, clienti: [], totale: 0, open: true };
        nuoviTavoli.push(tavolo);
      }
      tavolo.clienti.push(c);
    });

    nuoviTavoli = nuoviTavoli.map(t => {
      const totale = t.clienti.reduce((sum, c) => sum + (c.quota || 0) * (c.numeroPersone || 1), 0);
      return { ...t, totale, open: totale < (tavoliTipi[t.tipo] || 0) };
    });

    aggiornaSerata({ tavoli: nuoviTavoli });
  };

  const eliminaSerata = () => {
    if (!window.confirm("Vuoi eliminare questa serata?")) return;
    setSerate(serate.filter(s => s.id !== serata.id));
    navigate("/");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "'Segoe UI', sans-serif", backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      <h1 style={{ color: "#222" }}>{serata.nome} - <span style={{ color: "#555" }}>{serata.data || "-"}</span></h1>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button onClick={eliminaSerata} style={{ backgroundColor: "#ff4d4f", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 12px", cursor: "pointer", fontWeight: "bold" }}>❌ Elimina Serata</button>
        <button onClick={smistaClienti} style={{ backgroundColor: "#1890ff", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 12px", cursor: "pointer", fontWeight: "bold" }}>🔀 Smista Clienti</button>
      </div>

      <div style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
        <h3 style={{ margin: 0 }}>Aggiungi Tavolo:</h3>
        <select value={nuovoTavoloTipo} onChange={(e) => setNuovoTavoloTipo(e.target.value)} style={{ padding: "6px 8px", borderRadius: "6px", border: "1px solid #ccc" }}>
          {["garden", "pista", "zona F", "prive C", "prive D"].map(tipo => <option key={tipo} value={tipo}>{tipo}</option>)}
        </select>
        <button onClick={aggiungiTavolo} style={{ backgroundColor: "#52c41a", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 12px", cursor: "pointer", fontWeight: "bold" }}>Aggiungi Tavolo</button>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 600px" }}>
          <TavoloList tavoli={serata.tavoli} aggiornaSerata={aggiornaSerata} />
        </div>
        <div style={{ flex: "1 1 300px" }}>
          <ClienteList clienti={serata.clienti} aggiornaSerata={aggiornaSerata} />
        </div>
      </div>
    </div>
  );
}
