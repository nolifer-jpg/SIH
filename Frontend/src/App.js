import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Sidebar from './components/common/Sidebar';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import BiosecurityChecks from './pages/Biosecurity/BiosecurityChecks';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/*" element={<MainLayout />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

function MainLayout() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/biosecurity" element={<BiosecurityChecks />} />
          <Route path="/farms" element={<div className="p-6"><h1 className="text-2xl font-bold">Farm Management</h1><p>Coming Soon...</p></div>} />
          <Route path="/incidents" element={<div className="p-6"><h1 className="text-2xl font-bold">Incident Reports</h1><p>Coming Soon...</p></div>} />
          <Route path="/reports" element={<div className="p-6"><h1 className="text-2xl font-bold">Reports & Analytics</h1><p>Coming Soon...</p></div>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
