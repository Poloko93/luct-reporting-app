import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem('userRole');
      localStorage.removeItem('isAuthenticated');
      navigate('/login');
    }
  };

  const userRole = localStorage.getItem('userRole');

  return (
    <header className="header">
      <div className="header-content">
        <h1>LUCT Reporting System</h1>
        <div className="user-info">
          <span>Welcome, {userRole}</span>
          <button 
            className="btn btn-outline-light btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;