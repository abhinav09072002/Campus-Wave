import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = {
  admin: [
    { to: '/dashboard/admin', label: '📊 Overview', end: true },
    { to: '/dashboard/admin/students', label: '🎓 Students' },
    { to: '/dashboard/admin/courses', label: '📚 Courses' },
    { to: '/dashboard/admin/attendance', label: '✅ Attendance' },
    { to: '/dashboard/admin/results', label: '📝 Results' },
    { to: '/dashboard/admin/notices', label: '📢 Notices' },
  ],
  faculty: [
    { to: '/dashboard/faculty', label: '📊 Overview', end: true },
    { to: '/dashboard/faculty/courses', label: '📚 My Courses' },
    { to: '/dashboard/faculty/attendance', label: '✅ Attendance' },
    { to: '/dashboard/faculty/results', label: '📝 Results' },
    { to: '/dashboard/faculty/notices', label: '📢 Notices' },
  ],
  student: [
    { to: '/dashboard/student', label: '📊 Overview', end: true },
    { to: '/dashboard/student/courses', label: '📚 Courses' },
    { to: '/dashboard/student/attendance', label: '✅ Attendance' },
    { to: '/dashboard/student/results', label: '📝 Results' },
    { to: '/dashboard/student/notices', label: '📢 Notices' },
  ],
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = NAV_ITEMS[user?.role] || NAV_ITEMS.student;

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div style={styles.root}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>🏫 Campus Wave</div>
        <div style={styles.userInfo}>
          <div style={styles.avatar}>{user?.first_name?.[0] || user?.username?.[0]}</div>
          <div>
            <div style={styles.userName}>{user?.first_name || user?.username}</div>
            <div style={styles.userRole}>{user?.role}</div>
          </div>
        </div>
        <nav style={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.navLinkActive : {}),
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button style={styles.logoutBtn} onClick={handleLogout}>⬅ Logout</button>
      </aside>
      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

const styles = {
  root: { display: 'flex', minHeight: '100vh', background: '#f5f6fa' },
  sidebar: { width: 220, background: '#1a1a2e', display: 'flex',
    flexDirection: 'column', padding: '1.5rem 1rem', gap: 0, flexShrink: 0 },
  brand: { color: '#fff', fontWeight: 800, fontSize: '1rem',
    marginBottom: '1.8rem', padding: '0 0.5rem' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '0.7rem',
    padding: '0.8rem', background: 'rgba(255,255,255,0.07)',
    borderRadius: 10, marginBottom: '1.5rem' },
  avatar: { width: 36, height: 36, borderRadius: '50%',
    background: '#2a7d6f', color: '#fff', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    fontWeight: 800, fontSize: '1rem', flexShrink: 0 },
  userName: { color: '#fff', fontSize: '0.82rem', fontWeight: 600 },
  userRole: { color: '#aaa', fontSize: '0.7rem', textTransform: 'capitalize' },
  nav: { display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 },
  navLink: { color: '#aaa', textDecoration: 'none', padding: '0.55rem 0.75rem',
    borderRadius: 8, fontSize: '0.84rem', fontWeight: 500, transition: 'all 0.15s' },
  navLinkActive: { background: '#2a7d6f', color: '#fff' },
  logoutBtn: { background: 'rgba(255,255,255,0.07)', color: '#aaa',
    border: 'none', borderRadius: 8, padding: '0.55rem', cursor: 'pointer',
    fontSize: '0.82rem', marginTop: 'auto' },
  main: { flex: 1, padding: '2rem', overflow: 'auto' },
};
