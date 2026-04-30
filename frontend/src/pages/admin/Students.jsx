import { useEffect, useState } from 'react';
import { getStudents } from '../../api/client';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudents()
      .then((res) => setStudents(res.data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = students.filter((s) =>
    s.full_name.toLowerCase().includes(search.toLowerCase()) ||
    s.student_profile?.roll_number?.includes(search)
  );

  return (
    <div>
      <h1 style={styles.heading}>Students</h1>
      <input
        style={styles.search}
        placeholder="Search by name or roll number…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading ? <p>Loading…</p> : (
        <div style={styles.table}>
          <div style={styles.thead}>
            <span>Roll No.</span><span>Name</span><span>Branch</span>
            <span>Semester</span><span>Email</span>
          </div>
          {filtered.map((s) => (
            <div key={s.id} style={styles.row}>
              <span style={styles.roll}>{s.student_profile?.roll_number || '—'}</span>
              <span style={styles.name}>{s.full_name}</span>
              <span>{s.student_profile?.branch || '—'}</span>
              <span>{s.student_profile?.semester || '—'}</span>
              <span style={styles.email}>{s.email}</span>
            </div>
          ))}
          {filtered.length === 0 && <p style={styles.empty}>No students found.</p>}
        </div>
      )}
    </div>
  );
}

const styles = {
  heading: { fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem' },
  search: { width: '100%', maxWidth: 380, padding: '0.6rem 0.9rem',
    border: '1.5px solid #ddd', borderRadius: 8, fontSize: '0.88rem',
    marginBottom: '1.2rem', outline: 'none', boxSizing: 'border-box' },
  table: { background: '#fff', borderRadius: 14,
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden' },
  thead: { display: 'grid', gridTemplateColumns: '120px 1fr 120px 80px 1fr',
    padding: '0.75rem 1.2rem', background: '#f8f9fa',
    fontSize: '0.74rem', fontWeight: 700, color: '#888', textTransform: 'uppercase' },
  row: { display: 'grid', gridTemplateColumns: '120px 1fr 120px 80px 1fr',
    padding: '0.75rem 1.2rem', borderTop: '1px solid #f0f0f0',
    fontSize: '0.85rem', alignItems: 'center' },
  roll: { fontWeight: 700, color: '#2a7d6f' },
  name: { fontWeight: 600 },
  email: { color: '#888', fontSize: '0.78rem' },
  empty: { padding: '1.2rem', color: '#aaa', fontSize: '0.85rem' },
};
