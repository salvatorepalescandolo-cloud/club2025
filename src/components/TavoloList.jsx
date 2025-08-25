import React from "react";

export default function TavoloList({ tavoli, aggiornaSerata }) {
  const eliminaTavolo = (id) => {
    if (!window.confirm("Vuoi eliminare questo tavolo?")) return;
    aggiornaSerata({ tavoli: tavoli.filter((t) => t.id !== id) });
  };

  const aggiornaCliente = (tavoloId, clienteId, campo, valore) => {
    const nuoviTavoli = tavoli.map((t) => {
      if (t.id !== tavoloId) return t;

      const nuoviClienti = t.clienti.map((c) => {
        if (c.id !== clienteId) return c;
        return {
          ...c,
          [campo]:
            campo === "numeroPersone" || campo === "quota"
              ? parseInt(valore) || 0
              : valore,
        };
      });

      const totale = nuoviClienti.reduce(
        (sum, c) => sum + (c.quota || 0) * (c.numeroPersone || 1),
        0
      );

      const minimi = { garden: 300, pista: 300, "zona F": 350, "prive C": 500, "prive D": 600 };
      const open = totale < (minimi[t.tipo] || 0);

      return { ...t, clienti: nuoviClienti, totale, open };
    });

    aggiornaSerata({ tavoli: nuoviTavoli });
  };

  const contaSesso = (clienti) => {
    let M = 0, F = 0;
    clienti.forEach((c) => (c.sesso === "M" ? M++ : F++));
    return { M, F };
  };

  return (
    <div>
      <h2 style={{ color: "#333", marginBottom: "15px" }}>Tavoli</h2>
      {tavoli.length === 0 && <p style={{ color: "#777" }}>Nessun tavolo inserito</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {tavoli.map((t) => {
          const { M, F } = contaSesso(t.clienti);
          const postiOccupati = t.clienti.reduce((sum, c) => sum + (c.numeroPersone || 1), 0);
          const postiLiberi = 12 - postiOccupati;

          return (
            <div
              key={t.id}
              style={{
                borderRadius: "12px",
                padding: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                backgroundColor: t.open ? "#ffe0b2" : "#b2f2bb",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: "1.2rem" }}>{t.tipo.toUpperCase()}</strong>
                <button
                  onClick={() => eliminaTavolo(t.id)}
                  style={{
                    backgroundColor: "#ff4d4f",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  Elimina Tavolo
                </button>
              </div>
              <p style={{ margin: "5px 0" }}>
                Totale: €{t.totale} {t.open && <span style={{ color: "#d4380d", fontWeight: "bold" }}>⚠️ OPEN</span>}
              </p>
              <p style={{ margin: "5px 0" }}>Posti: {postiOccupati}/12 (Liberi: {postiLiberi}) | Clienti M: {M}, F: {F}</p>
              
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {t.clienti.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      borderRadius: "8px",
                      backgroundColor: "#fff",
                      padding: "8px",
                      minWidth: "200px",
                      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <input
                      type="text"
                      value={c.nome}
                      onChange={(e) => aggiornaCliente(t.id, c.id, "nome", e.target.value)}
                      style={{ flex: "1", padding: "3px 5px" }}
                      placeholder="Nome"
                    />
                    <select
                      value={c.sesso}
                      onChange={(e) => aggiornaCliente(t.id, c.id, "sesso", e.target.value)}
                      style={{ padding: "3px" }}
                    >
                      <option value="M">M</option>
                      <option value="F">F</option>
                    </select>
                    <input
                      type="number"
                      value={c.numeroPersone}
                      onChange={(e) => aggiornaCliente(t.id, c.id, "numeroPersone", e.target.value)}
                      style={{ width: "50px", padding: "3px" }}
                      min="1"
                      max="12"
                      placeholder="Persone"
                    />
                    <input
                      type="number"
                      value={c.quota}
                      onChange={(e) => aggiornaCliente(t.id, c.id, "quota", e.target.value)}
                      style={{ width: "50px", padding: "3px" }}
                      min="0"
                      placeholder="Quota"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
