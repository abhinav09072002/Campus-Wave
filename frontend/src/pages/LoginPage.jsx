import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(form.username, form.password);
      navigate(user.role === 'student' ? '/dashboard/student' : '/dashboard/admin');
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>🏫</div>
        <h1 style={styles.title}>Campus Wave</h1>
        <p style={styles.sub}>Sign in to your account</p>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input}
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              autoFocus
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: '#f5f6fa' },
  card: { background: '#fff', borderRadius: 16, padding: '2.5rem 2rem',
    boxShadow: '0 4px 32px rgba(0,0,0,0.09)', width: '100%', maxWidth: 380 },
  logo: { fontSize: '2.5rem', textAlign: 'center', marginBottom: '0.5rem' },
  title: { textAlign: 'center', fontSize: '1.6rem', fontWeight: 800,
    margin: 0, color: '#1a1a2e' },
  sub: { textAlign: 'center', color: '#888', fontSize: '0.85rem',
    margin: '0.4rem 0 1.5rem' },
  field: { marginBottom: '1rem' },
  label: { display: 'block', fontSize: '0.8rem', fontWeight: 600,
    color: '#555', marginBottom: '0.4rem' },
  input: { width: '100%', padding: '0.6rem 0.9rem', border: '1.5px solid #ddd',
    borderRadius: 8, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '0.75rem', background: '#2a7d6f',
    color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.95rem',
    fontWeight: 700, cursor: 'pointer', marginTop: '0.5rem' },
  error: { background: '#fff0f0', color: '#c0392b', padding: '0.6rem 0.9rem',
    borderRadius: 8, fontSize: '0.82rem', marginBottom: '1rem' },
};
