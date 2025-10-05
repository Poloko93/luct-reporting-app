import React, { useState } from 'react';
import Header from '../common/Header.js';
import Sidebar from '../common/sidebar.js';
import Monitoring from './Monitoring.js';
import Rating from './Rating.js';
import '../../styles/dashboard.css';

const StudentDashboard = ({ onLogout }) => {
  const [activeModule, setActiveModule] = useState('monitoring');

  const studentModules = [
    { id: 'monitoring', name: 'Monitoring', icon: '👁️' },
    { id: 'rating', name: 'Rating', icon: '⭐' }
  ];

  const renderModuleContent = () => {
    switch(activeModule) {
      case 'monitoring':
        return <Monitoring />;
      case 'rating':
        return <Rating />;
      default:
        return <Monitoring />;
    }
  };

  return (
    <div className="dashboard">
      <Header onLogout={onLogout} />
      <div className="dashboard-body">
        <Sidebar 
          modules={studentModules}
          activeModule={activeModule}
          onModuleChange={setActiveModule}
          userRole="student"
        />
        <main className="dashboard-main">
          <div className="container-fluid">
            <div className="row mb-4">
              <div className="col-12">
                <div className="welcome-card bg-primary text-white p-4 rounded">
                  <h3>Welcome, Student!</h3>
                  <p className="mb-0">Monitor your class progress and provide ratings for lectures.</p>
                </div>
              </div>
            </div>
            {renderModuleContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;