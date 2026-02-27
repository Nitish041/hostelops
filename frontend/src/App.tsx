import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { useAuth } from './state/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import AdminPanel from './pages/AdminPanel';

const Home: React.FC = () => {
  const { user } = useAuth();

  if (user?.role === 'student') {
    return <StudentDashboard />;
  }
  if (user?.role === 'admin') {
    return <AdminPanel />;
  }

  return (
    <div className="landing">
      <h1>HostelOps</h1>
      <p>Smart hostel complaint &amp; maintenance management.</p>
      <div className="landing-actions">
        <Link to="/login" className="primary-btn">
          Login
        </Link>
        <Link to="/register" className="secondary-btn">
          Register as student
        </Link>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/student"
        element={
          <ProtectedRoute roles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={['admin']}>
            <AdminPanel />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default App;

