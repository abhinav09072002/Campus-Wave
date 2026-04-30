import { useEffect, useState } from 'react';
import { getNotices, createNotice, deleteNotice } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

const CATEGORY_COLORS = {
  general: '#3498db', exam: '#e74c3c', event: '#2ecc71',
  holiday: '#f39c12', urgent: '#c0392b',
};

export default function NoticesPage() {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState({ title: '', body: '', category: 'general', is_pinned: false });
  const [showForm, setShowForm] = useState(false);

  const canPost = user?.role === 'admin' || user?.role === 'faculty';

  useEffect(() => {
    getNotices().then((res) => setNotices(res.data));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const { data } = await createNotice(form);
    setNotices([data, ...notices]);
    setForm({ title: '', body: '', category: 'general', is_pinned: false });
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    await deleteNotice(id);
    setNotices(notices.filter((n) => n.id !== id));
  };

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.heading}>Notices</h1>
        {canPost && (
          <button style={styles.btn} onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ New Notice'}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleCreate} style={styles.form}>
          <input style={styles.input} placeholder="Title" required
            value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea style={styles.textarea} placeholder="Body" required rows={4}
            value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <div style={styles.formRow}>
            <select style={styles.select} value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {['general', 'exam', 'event', 'holiday', 'urgent'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <label style={styles.checkLabel}>
              <input type="checkbox" checked={form.is_pinned}
                onChange={(e) => setForm({ ...form, is_pinned: e.target.checked })} />
              {' '}Pin notice
            </label>
            <button style={styles.btn} type="submit">Post</button>
          </div>
        </form>
      )}

      <div style={styles.list}>
        {notices.map((n) => (
          <div key={n.id} style={styles.noticeCard}>
            <div style={{ ...styles.categoryBadge, background: CATEGORY_COLORS[n.category] }}>
              {n.category}
            </div>
            <div style={styles.noticeTitle}>{n.is_pinned ? '📌 ' : ''}{n.title}</div>
            <div style={styles.noticeBody}>{n.body}</div>
            <div style={styles.noticeMeta}>
              Posted by {n.posted_by_name} · {new Date(n.created_at).toLocaleDateString()}
              {canPost && (
                <button style={styles.deleteBtn} onClick={() => handleDelete(n.id)}>Delete</button>
              )}
            </div>
          </div>
        ))}
        {notices.length === 0 && <p style={styles.empty}>No notices posted yet.</p>}
      </div>
    </div>
  );
}

const styles = {
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: '1.5rem' },
  heading: { fontSize: '1.4rem', fontWeight: 800, margin: 0 },
  btn: { background: '#2a7d6f', color: '#fff', border: 'none',
    borderRadius: 8, padding: '0.55rem 1.2rem', fontWeight: 700,
    fontSize: '0.85rem', cursor: 'pointer' },
  form: { background: '#fff', borderRadius: 14, padding: '1.4rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: '1.5rem',
    display: 'flex', flexDirection: 'column', gap: '0.8rem' },
  input: { padding: '0.6rem 0.9rem', border: '1.5px solid #ddd',
    borderRadius: 8, fontSize: '0.9rem', outline: 'none' },
  textarea: { padding: '0.6rem 0.9rem', border: '1.5px solid #ddd',
    borderRadius: 8, fontSize: '0.9rem', outline: 'none', resize: 'vertical' },
  formRow: { display: 'flex', alignItems: 'center', gap: '1rem' },
  select: { padding: '0.5rem 0.8rem', border: '1.5px solid #ddd',
    borderRadius: 8, fontSize: '0.85rem' },
  checkLabel: { fontSize: '0.85rem', color: '#555' },
  list: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  noticeCard: { background: '#fff', borderRadius: 14, padding: '1.2rem 1.4rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  categoryBadge: { display: 'inline-block', color: '#fff', fontSize: '0.68rem',
    fontWeight: 700, padding: '0.2rem 0.7rem', borderRadius: 999,
    textTransform: 'uppercase', marginBottom: '0.6rem' },
  noticeTitle: { fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem' },
  noticeBody: { fontSize: '0.85rem', color: '#555', lineHeight: 1.6, marginBottom: '0.6rem' },
  noticeMeta: { fontSize: '0.75rem', color: '#aaa', display: 'flex',
    alignItems: 'center', gap: '1rem' },
  deleteBtn: { background: 'none', border: 'none', color: '#e74c3c',
    cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600 },
  empty: { color: '#aaa', fontSize: '0.85rem' },
};
