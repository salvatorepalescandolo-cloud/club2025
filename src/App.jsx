import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import SerataForm from "./components/SerataForm";
import SerataList from "./pages/SerataList";
import SerataDetail from "./pages/SerataDetail";
import "./App.css";

function App() {
  const [serate, setSerate] = useState([]);

  useEffect(() => {
    const dati = localStorage.getItem("serate");
    if (dati) setSerate(JSON.parse(dati));
  }, []);

  useEffect(() => {
    localStorage.setItem("serate", JSON.stringify(serate));
  }, [serate]);

  const aggiungiSerata = (nuovaSerata) => {
    setSerate([
      ...serate,
      {
        ...nuovaSerata,
        id: Date.now(),
        tavoli: [],
        clienti: [],
      },
    ]);
  };

  const eliminaSerata = (id) => {
    setSerate(serate.filter((s) => s.id !== id));
  };

  return (
    <div className="App" style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9", minHeight: "100vh", padding: "20px" }}>
      <nav style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <Link style={{ textDecoration: "none", padding: "10px 15px", borderRadius: "8px", backgroundColor: "#1890ff", color: "#fff", fontWeight: "bold" }} to="/">🏠 Home</Link>
        <Link style={{ textDecoration: "none", padding: "10px 15px", borderRadius: "8px", backgroundColor: "#52c41a", color: "#fff", fontWeight: "bold" }} to="/crea">➕ Crea Serata</Link>
      </nav>

      <Routes>
        <Route path="/" element={<SerataList serate={serate} onDelete={eliminaSerata} />} />
        <Route path="/crea" element={<SerataForm onAggiungi={aggiungiSerata} />} />
        <Route path="/serata/:id" element={<SerataDetail serate={serate} setSerate={setSerate} />} />
      </Routes>
    </div>
  );
}

export default App;
