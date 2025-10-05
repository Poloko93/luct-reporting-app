import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import only the components that exist
import Login from './components/auth/Login.js';
import Register from './components/auth/Register.js';
import LecturerDashboard from './components/lecturer/LecturerDashboard.js';
import StudentDashboard from './components/student/StudentDashboard.js';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated');
    const role = localStorage.getItem('userRole');
    if (auth === 'true' && role) {
      setIsAuthenticated(true);
      setUserRole(role);
    }
  }, []);

  const handleLogin = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', role);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/login" 
            element={
              !isAuthenticated ? 
              <Login onLogin={handleLogin} /> : 
              <Navigate to={`/${userRole}`} replace />
            } 
          />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/lecturer/*" 
            element={
              isAuthenticated && userRole === 'lecturer' ? 
              <LecturerDashboard onLogout={handleLogout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/student/*" 
            element={
              isAuthenticated && userRole === 'student' ? 
              <StudentDashboard onLogout={handleLogout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          {/* Redirect PRL and PL roles to lecturer dashboard for now */}
          <Route 
            path="/prl/*" 
            element={
              isAuthenticated && userRole === 'prl' ? 
              <LecturerDashboard onLogout={handleLogout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/pl/*" 
            element={
              isAuthenticated && userRole === 'pl' ? 
              <LecturerDashboard onLogout={handleLogout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;