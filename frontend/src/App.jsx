import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import DashboardLayout from './components/DashboardLayout';
import LoginPage from './pages/LoginPage';
import AdminOverview from './pages/admin/Overview';
import StudentsPage from './pages/admin/Students';
import NoticesPage from './pages/admin/Notices';

function PrivateRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard/student" replace />;
  return children;
}

// Placeholder for pages not yet built
const Placeholder = ({ title }) => (
  <div style={{ padding: '2rem' }}>
    <h2 style={{ fontWeight: 800 }}>{title}</h2>
    <p style={{ color: '#888', marginTop: '0.5rem' }}>This page is ready to be built.</p>
  </div>
);

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Admin routes */}
      <Route path="/dashboard/admin" element={
        <PrivateRoute roles={['admin']}><DashboardLayout /></PrivateRoute>
      }>
        <Route index element={<AdminOverview />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="courses" element={<Placeholder title="Courses Management" />} />
        <Route path="attendance" element={<Placeholder title="Attendance Management" />} />
        <Route path="results" element={<Placeholder title="Results Management" />} />
        <Route path="notices" element={<NoticesPage />} />
      </Route>

      {/* Faculty routes */}
      <Route path="/dashboard/faculty" element={
        <PrivateRoute roles={['faculty']}><DashboardLayout /></PrivateRoute>
      }>
        <Route index element={<AdminOverview />} />
        <Route path="courses" element={<Placeholder title="My Courses" />} />
        <Route path="attendance" element={<Placeholder title="Mark Attendance" />} />
        <Route path="results" element={<Placeholder title="Enter Results" />} />
        <Route path="notices" element={<NoticesPage />} />
      </Route>

      {/* Student routes */}
      <Route path="/dashboard/student" element={
        <PrivateRoute roles={['student']}><DashboardLayout /></PrivateRoute>
      }>
        <Route index element={<AdminOverview />} />
        <Route path="courses" element={<Placeholder title="My Courses" />} />
        <Route path="attendance" element={<Placeholder title="My Attendance" />} />
        <Route path="results" element={<Placeholder title="My Results" />} />
        <Route path="notices" element={<NoticesPage />} />
      </Route>

      <Route path="/" element={
        user ? <Navigate to={`/dashboard/${user.role}`} /> : <Navigate to="/login" />
      } />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
