import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Subject from './pages/Subject';
import DSA from './pages/DSA';
import DSAProblem from './pages/DSAProblem';
import AdminDashboard from './pages/AdminDashboard';
import ManageSubject from './pages/ManageSubject';
import CreateSubject from './pages/CreateSubject';
import CreateDSAProblem from './pages/CreateDSAProblem';
import DSASubmissions from './pages/DSASubmissions';

import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Student Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/subject/:id"
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <Subject />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dsa"
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <DSA />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dsa/:id"
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <DSAProblem />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/subject/create"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <CreateSubject />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/subject/:id"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <ManageSubject />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dsa/create"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <CreateDSAProblem />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dsa/:id/submissions"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <DSASubmissions />
                  </ProtectedRoute>
                }
              />

              {/* Default Route */}
              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
