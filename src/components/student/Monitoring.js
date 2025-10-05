import React, { useState, useEffect } from 'react';
import SearchBar from '../common/SearchBar.js';
import '../../styles/tables.css';

const Monitoring = () => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('all');

  useEffect(() => {
    // Mock data for student monitoring
    const mockReports = [
      {
        id: 1,
        courseCode: 'DIWA2110',
        courseName: 'Web Application Development',
        lecturer: 'Dr. Thokoana Tsekiso',
        date: '2024-03-15',
        week: 6,
        topic: 'React Components and State Management',
        attendance: '38/45',
        venue: 'Lab 301',
        time: '14:00 - 16:00'
      },
      {
        id: 2,
        courseCode: 'DBSA2110',
        courseName: 'Database Systems',
        lecturer: 'Prof. John Smith',
        date: '2024-03-14',
        week: 6,
        topic: 'SQL Advanced Queries',
        attendance: '40/45',
        venue: 'Lab 302',
        time: '10:00 - 12:00'
      }
    ];

    setReports(mockReports);
    setFilteredReports(mockReports);
  }, []);

  const courses = [...new Set(reports.map(report => report.courseCode))];

  const handleSearch = (searchTerm) => {
    let filtered = reports;

    if (selectedCourse !== 'all') {
      filtered = filtered.filter(report => report.courseCode === selectedCourse);
    }

    if (searchTerm) {
      filtered = filtered.filter(report =>
        report.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.lecturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.topic.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredReports(filtered);
  };

  const handleCourseFilter = (courseCode) => {
    setSelectedCourse(courseCode);
    let filtered = reports;

    if (courseCode !== 'all') {
      filtered = filtered.filter(report => report.courseCode === courseCode);
    }

    setFilteredReports(filtered);
  };

  return (
    <div className="monitoring-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Class Monitoring</h4>
        <div className="d-flex gap-2">
          <select 
            className="form-select"
            value={selectedCourse}
            onChange={(e) => handleCourseFilter(e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="all">All Courses</option>
            {courses.map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
          <SearchBar onSearch={handleSearch} placeholder="Search lectures..." />
        </div>
      </div>

      <div className="row">
        {filteredReports.map(report => (
          <div key={report.id} className="col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header bg-light">
                <strong>{report.courseCode} - {report.courseName}</strong>
              </div>
              <div className="card-body">
                <div className="mb-2">
                  <strong>Lecturer:</strong> {report.lecturer}
                </div>
                <div className="mb-2">
                  <strong>Date:</strong> {new Date(report.date).toLocaleDateString()} (Week {report.week})
                </div>
                <div className="mb-2">
                  <strong>Time:</strong> {report.time}
                </div>
                <div className="mb-2">
                  <strong>Venue:</strong> {report.venue}
                </div>
                <div className="mb-2">
                  <strong>Attendance:</strong> 
                  <span className="badge bg-primary ms-2">{report.attendance}</span>
                </div>
                <div className="mb-3">
                  <strong>Topic:</strong>
                  <p className="mb-0 mt-1 text-muted">{report.topic}</p>
                </div>
              </div>
              <div className="card-footer bg-transparent">
                <small className="text-muted">
                  Last updated: {new Date().toLocaleDateString()}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <div className="text-center py-5">
          <div className="text-muted">
            <p>No lecture reports found for the selected criteria.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Monitoring;