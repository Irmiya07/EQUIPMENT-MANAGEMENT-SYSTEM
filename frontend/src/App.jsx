import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import { EquipmentProvider } from './context/EquipmentContext.jsx';
import Layout from './components/Layout.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';

export default function App() {
  const { user, loading } = useAuth();
  if (loading)
    return <div className="grid min-h-screen place-items-center"><div className="size-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" /></div>;

  const guest = (page) => (user ? <Navigate to="/" replace /> : page);

  return (
    <Routes>
      <Route path="/login" element={guest(<AuthPage key="login" />)} />
      <Route path="/register" element={guest(<AuthPage key="register" isRegister />)} />
      <Route path="/" element={user
        ? <EquipmentProvider><Layout><Dashboard /></Layout></EquipmentProvider>
        : <Navigate to="/login" replace />} />
      <Route path="*" element={<div className="p-20 text-center">Page not found. <Link className="text-indigo-600" to="/">Go home</Link></div>} />
    </Routes>
  );
}