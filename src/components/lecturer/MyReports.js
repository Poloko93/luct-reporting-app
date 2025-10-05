import React, { useState, useEffect } from 'react';
import SearchBar from '../common/SearchBar.js';
import ExcelExport from '../common/ExcelExport.js';
import '../../styles/tables.css';

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);

  useEffect(() => {
    // Load reports from localStorage or use mock data
    const savedReports = JSON.parse(localStorage.getItem('lecturerReports') || '[]');
    
    if (savedReports.length === 0) {
      // Add mock data if no reports exist
      const mockReports = [
        {
          id: 1,
          facultyName: 'Faculty of ICT',
          className: 'DIWA2110 - Web Development',
          weekOfReporting: 6,
          dateOfLecture: '2024-03-15',
          courseName: 'Web Application Development',
          courseCode: 'DIWA2110',
          lecturerName: 'Dr. Thokoana Tsekiso',
          actualStudentsPresent: 38,
          totalRegisteredStudents: 45,
          venue: 'Lab 301',
          scheduledTime: '14:00',
          topicTaught: 'React Components and State Management',
          learningOutcomes: 'Students understood React hooks and component lifecycle',
          recommendations: 'More practical examples needed',
          status: 'Submitted',
          submittedDate: '2024-03-15'
        }
      ];
      setReports(mockReports);
      setFilteredReports(mockReports);
      localStorage.setItem('lecturerReports', JSON.stringify(mockReports));
    } else {
      setReports(savedReports);
      setFilteredReports(savedReports);
    }
  }, []);

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      setFilteredReports(reports);
      return;
    }

    const filtered = reports.filter(report =>
      report.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.topicTaught.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredReports(filtered);
  };

  const exportData = filteredReports.map(report => ({
    'Faculty Name': report.facultyName,
    'Class Name': report.className,
    'Week': report.weekOfReporting,
    'Date': report.dateOfLecture,
    'Course': report.courseName,
    'Course Code': report.courseCode,
    'Students Present': report.actualStudentsPresent,
    'Total Students': report.totalRegisteredStudents,
    'Venue': report.venue,
    'Time': report.scheduledTime,
    'Topic': report.topicTaught,
    'Learning Outcomes': report.learningOutcomes,
    'Recommendations': report.recommendations,
    'Status': report.status
  }));

  return (
    <div className="reports-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>My Submitted Reports</h4>
        <div className="d-flex gap-2">
          <SearchBar onSearch={handleSearch} placeholder="Search reports..." />
          <ExcelExport 
            data={exportData} 
            filename="my-reports" 
            buttonText="Export to Excel"
          />
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Week</th>
              <th>Course</th>
              <th>Class</th>
              <th>Date</th>
              <th>Students</th>
              <th>Topic</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map(report => (
              <tr key={report.id}>
                <td>Week {report.weekOfReporting}</td>
                <td>
                  <strong>{report.courseCode}</strong><br />
                  <small>{report.courseName}</small>
                </td>
                <td>{report.className}</td>
                <td>{new Date(report.dateOfLecture).toLocaleDateString()}</td>
                <td>
                  {report.actualStudentsPresent}/{report.totalRegisteredStudents}
                </td>
                <td>
                  <div className="topic-preview">
                    {report.topicTaught.length > 50 
                      ? `${report.topicTaught.substring(0, 50)}...` 
                      : report.topicTaught
                    }
                  </div>
                </td>
                <td>
                  <span className={`badge ${
                    report.status === 'Submitted' ? 'bg-warning' :
                    report.status === 'Reviewed' ? 'bg-success' :
                    report.status === 'Rejected' ? 'bg-danger' : 'bg-secondary'
                  }`}>
                    {report.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => alert(`Viewing report: ${report.topicTaught}`)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredReports.length === 0 && (
          <div className="text-center py-4">
            <p className="text-muted">No reports found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReports;