
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { OfficerRecord } from './pages/OfficerRecord';
import { CrimeManagement } from './pages/CrimeManagement';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Home />} />
          <Route path="settings" element={<Settings />} />
          <Route path="officer-record" element={<OfficerRecord />} />
          <Route path="crime-management" element={<CrimeManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
