import { useEffect, useState } from 'react';
import { getStudents, getFaculty, getCourses, getNotices } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

function StatCard({ icon, label, value, color }) {
  return (
    <div style={{ ...styles.statCard, borderTop: `4px solid ${color}` }}>
      <div style={styles.statIcon}>{icon}</div>
      <div style={styles.statValue}>{value ?? '—'}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  );
}

export default function AdminOverview() {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    Promise.all([getStudents(), getFaculty(), getCourses(), getNotices()])
      .then(([students, faculty, courses, noticesRes]) => {
        setStats({
          students: students.data.length,
          faculty: faculty.data.length,
          courses: courses.data.length,
          notices: noticesRes.data.length,
        });
        setNotices(noticesRes.data.slice(0, 5));
      })
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1 style={styles.heading}>Welcome back, {user?.first_name || user?.username} 👋</h1>
      <p style={styles.sub}>Here's what's happening at your campus today.</p>

      <div style={styles.statsGrid}>
        <StatCard icon="🎓" label="Total Students" value={stats.students} color="#2a7d6f" />
        <StatCard icon="👩‍🏫" label="Faculty" value={stats.faculty} color="#8e44ad" />
        <StatCard icon="📚" label="Courses" value={stats.courses} color="#e67e22" />
        <StatCard icon="📢" label="Notices" value={stats.notices} color="#e74c3c" />
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Notices</h2>
        {notices.length === 0 && <p style={styles.empty}>No notices yet.</p>}
        {notices.map((n) => (
          <div key={n.id} style={styles.noticeItem}>
            <div style={styles.noticeTitle}>{n.is_pinned ? '📌 ' : ''}{n.title}</div>
            <div style={styles.noticeMeta}>
              {n.category} · {new Date(n.created_at).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  heading: { fontSize: '1.5rem', fontWeight: 800, margin: 0 },
  sub: { color: '#888', margin: '0.3rem 0 1.8rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '1rem', marginBottom: '2rem' },
  statCard: { background: '#fff', borderRadius: 12, padding: '1.4rem 1.2rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  statIcon: { fontSize: '1.6rem', marginBottom: '0.6rem' },
  statValue: { fontSize: '2rem', fontWeight: 900, color: '#1a1a2e' },
  statLabel: { fontSize: '0.78rem', color: '#888', marginTop: '0.2rem' },
  section: { background: '#fff', borderRadius: 14, padding: '1.4rem 1.6rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  sectionTitle: { fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: '#1a1a2e' },
  noticeItem: { padding: '0.75rem 0', borderBottom: '1px solid #f0f0f0' },
  noticeTitle: { fontWeight: 600, fontSize: '0.88rem', color: '#1a1a2e' },
  noticeMeta: { fontSize: '0.75rem', color: '#aaa', marginTop: '0.2rem', textTransform: 'capitalize' },
  empty: { color: '#aaa', fontSize: '0.85rem' },
};
