
import React, { useEffect, useState, useMemo } from "react";
import DataTable from "./components/DataTable";
import SearchBar from "./components/SearchBar";
import WaterMixingCalculator from './components/WaterMixingCalculator';


const API_URL = "http://localhost:4000/api/water";

function App() {
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Помилка отримання даних з API");
        const data = await res.json();
        setRawData(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filtered = useMemo(() => {
    let result = rawData;
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter((item) => {
        const waterBody = String(item.waterBody || item.river || "").toLowerCase();
        const location = String(item.location || "").toLowerCase();
        return waterBody.includes(q) || location.includes(q);
      });
    }
    const copy = [...result];
    copy.sort((a, b) => {
      const aPh = Number(a.ph || a.pH || 0);
      const bPh = Number(b.ph || b.pH || 0);
      return sortAsc ? aPh - bPh : bPh - aPh;
    });
    return copy;
  }, [rawData, query, sortAsc]);

  return (
    <div className="app-root">
      <h1>Моніторинг якості води</h1>
      <p className="subtitle">
        Фронтенд ЛР2. Дані беруться з API ЛР1 (варіант «Вода»).
      </p>

      <div className="card">
        <div className="controls">
          <SearchBar value={query} onChange={setQuery} />
          <button
            className="input"
            style={{ cursor: "pointer" }}
            onClick={() => setSortAsc((prev) => !prev)}
          >
            Сортувати за pH: {sortAsc ? "зростання" : "спадання"}
          </button>
        </div>
        <p className="status">
          {loading && "Завантаження даних з API..."}
          {error && <span className="error">Помилка: {error}</span>}
          {!loading && !error && `Записів: ${filtered.length}`}
        </p>
        <DataTable data={filtered} />
        <WaterMixingCalculator />
      </div>
    </div>
  );
}

export default App;
