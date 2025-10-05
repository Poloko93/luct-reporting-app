import React, { useState } from 'react';
import Header from '../common/Header.js';
import Sidebar from '../common/sidebar.js';
import ReportingForm from './ReportingForm.js';
import MyReports from './MyReports.js';
import '../../styles/dashboard.css';

const LecturerDashboard = ({ onLogout }) => {
  const [activeModule, setActiveModule] = useState('reports');

  const lecturerModules = [
    { id: 'classes', name: 'Classes', icon: '📚' },
    { id: 'reports', name: 'Reports', icon: '📊' },
    { id: 'monitoring', name: 'Monitoring', icon: '👁️' },
    { id: 'rating', name: 'Rating', icon: '⭐' }
  ];

  const renderModuleContent = () => {
    switch(activeModule) {
      case 'reports':
        return <ReportingForm />;
      case 'classes':
        return <MyReports />;
      case 'monitoring':
        return <div className="module-content"><h4>Monitoring</h4><p>Monitoring content here...</p></div>;
      case 'rating':
        return <div className="module-content"><h4>Rating</h4><p>Rating system content here...</p></div>;
      default:
        return <ReportingForm />;
    }
  };

  return (
    <div className="dashboard">
      <Header onLogout={onLogout} />
      <div className="dashboard-body">
        <Sidebar 
          modules={lecturerModules}
          activeModule={activeModule}
          onModuleChange={setActiveModule}
          userRole="lecturer"
        />
        <main className="dashboard-main">
          <div className="container-fluid">
            <div className="row mb-4">
              <div className="col-12">
                <div className="welcome-card bg-primary text-white p-4 rounded">
                  <h3>Lecturer Dashboard</h3>
                  <p className="mb-0">Submit reports and manage your classes.</p>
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

export default LecturerDashboard;