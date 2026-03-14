import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export default function App() {
  const [health, setHealth]     = useState(null);
  const [products, setProducts] = useState([]);
  const [form, setForm]         = useState({ name: '', price: '' });
  const [error, setError]       = useState('');

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then(r => r.json())
      .then(setHealth)
      .catch(() => setError('Backend unreachable. Is the Spring Boot server running?'));

    fetch(`${API_URL}/api/products`)
      .then(r => r.json())
      .then(setProducts)
      .catch(() => {});
  }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    const res  = await fetch(`${API_URL}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, price: parseFloat(form.price) }),
    });
    const data = await res.json();
    setProducts(prev => [...prev, data]);
    setForm({ name: '', price: '' });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Full-Stack App — Spring Boot + React</h1>

      {/* Health Status */}
      <div style={{ ...styles.card, borderLeft: `4px solid ${health ? '#22c55e' : '#ef4444'}` }}>
        <h2>Backend Health</h2>
        {error  && <p style={{ color: '#ef4444' }}>{error}</p>}
        {health && <p style={{ color: '#22c55e' }}>✅ {health.message}</p>}
        <small style={{ color: '#888' }}>API URL: {API_URL}</small>
      </div>

      {/* Product List */}
      <div style={styles.card}>
        <h2>Products</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Price ($)</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td style={styles.td}>{p.id}</td>
                <td style={styles.td}>{p.name}</td>
                <td style={styles.td}>{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Form */}
      <div style={styles.card}>
        <h2>Add Product</h2>
        <form onSubmit={addProduct} style={styles.form}>
          <input
            style={styles.input}
            placeholder="Product name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            style={styles.input}
            placeholder="Price"
            type="number"
            step="0.01"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            required
          />
          <button style={styles.button} type="submit">Add</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: 700, margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' },
  title:     { textAlign: 'center', color: '#1e293b' },
  card:      { background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: 20, marginBottom: 20 },
  table:     { width: '100%', borderCollapse: 'collapse' },
  th:        { background: '#e2e8f0', padding: '8px 12px', textAlign: 'left' },
  td:        { padding: '8px 12px', borderBottom: '1px solid #e2e8f0' },
  form:      { display: 'flex', gap: 10, flexWrap: 'wrap' },
  input:     { flex: 1, padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: 6, minWidth: 140 },
  button:    { padding: '8px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' },
};
