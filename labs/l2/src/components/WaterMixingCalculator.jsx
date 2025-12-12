// components/WaterMixingCalculator.jsx
import { useEffect, useState } from 'react';

function WaterMixingCalculator() {
  const [form, setForm] = useState({
    river: '',
    Qr: '',
    Qd: '',
    Cbg: '',
    Cd: '',
    n: '',
    limit: 1
  });
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const fetchHistory = async () => {
    const res = await fetch('http://localhost:4000/api/water/mixing/history');
    const json = await res.json();
    if (json.success) setHistory(json.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleMock = async () => {
    const res = await fetch('http://localhost:4000/api/water/mixing/mock');
    const json = await res.json();
    if (json.success) setForm(json.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('http://localhost:4000/api/water/mixing/calc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          Qr: Number(form.Qr),
          Qd: Number(form.Qd),
          Cbg: Number(form.Cbg),
          Cd: Number(form.Cd),
          n: Number(form.n),
          limit: Number(form.limit)
        })
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Помилка розрахунку');
      setResult(json.data);
      await fetchHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2>Моделювання змішування у водному обʼєкті</h2>
      <p>Введи параметри або згенеруй референтні значення.</p>

      <button type="button" onClick={handleMock}>
        Заповнити референтними значеннями
      </button>

      <form onSubmit={handleSubmit}>
        <input
          name="river"
          placeholder="Назва річки"
          value={form.river}
          onChange={handleChange}
          required
        />
        <input
          name="Qr"
          type="number"
          step="0.001"
          placeholder="Qr (м³/с)"
          value={form.Qr}
          onChange={handleChange}
          required
        />
        <input
          name="Qd"
          type="number"
          step="0.001"
          placeholder="Qd (м³/с)"
          value={form.Qd}
          onChange={handleChange}
          required
        />
        <input
          name="Cbg"
          type="number"
          step="0.001"
          placeholder="Cbg (мг/л)"
          value={form.Cbg}
          onChange={handleChange}
          required
        />
        <input
          name="Cd"
          type="number"
          step="0.001"
          placeholder="Cd (мг/л)"
          value={form.Cd}
          onChange={handleChange}
          required
        />
        <input
          name="n"
          type="number"
          step="0.01"
          placeholder="n (1–5)"
          value={form.n}
          onChange={handleChange}
          required
        />
        <input
          name="limit"
          type="number"
          step="0.001"
          placeholder="Норматив (мг/л)"
          value={form.limit}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Розрахунок...' : 'Розрахувати'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div>
          <h3>Результат моделювання</h3>
          <p>Cmax: {result.Cmax.toFixed(3)} мг/л</p>
          <p>Норматив: {result.limit} мг/л</p>
          <p>
            Статус:{' '}
            {result.status === 'within_limit' ? 'в межах нормативу' : 'є перевищення'}
          </p>
          <p>{result.comment}</p>
        </div>
      )}

      <h3>Історія розрахунків</h3>
      <table>
        <thead>
          <tr>
            <th>Дата</th>
            <th>Річка</th>
            <th>Cmax, мг/л</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {history.map((row) => (
            <tr key={row._id}>
              <td>{new Date(row.createdAt).toLocaleString()}</td>
              <td>{row.river}</td>
              <td>{row.Cmax.toFixed(3)}</td>
              <td>
                {row.status === 'within_limit' ? 'норма' : 'перевищення'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default WaterMixingCalculator;
