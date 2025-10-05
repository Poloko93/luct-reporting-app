import React, { useState, useEffect } from 'react';
import '../../styles/forms.css';

const ReportingForm = () => {
  const [formData, setFormData] = useState({
    facultyName: 'Faculty of Information Communication Technology',
    className: '',
    weekOfReporting: '',
    dateOfLecture: '',
    courseName: '',
    courseCode: '',
    lecturerName: 'Dr. Thokoana Tsekiso',
    actualStudentsPresent: '',
    totalRegisteredStudents: '45',
    venue: '',
    scheduledTime: '',
    topicTaught: '',
    learningOutcomes: '',
    recommendations: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Set current date as default
    const today = new Date().toISOString().split('T')[0];
    setFormData(prev => ({
      ...prev,
      dateOfLecture: today
    }));
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Save to localStorage for demo purposes
    const reports = JSON.parse(localStorage.getItem('lecturerReports') || '[]');
    reports.push({
      id: reports.length + 1,
      ...formData,
      status: 'Submitted',
      submittedDate: new Date().toISOString()
    });
    localStorage.setItem('lecturerReports', JSON.stringify(reports));
    
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    
    // Reset form
    setFormData({
      facultyName: 'Faculty of Information Communication Technology',
      className: '',
      weekOfReporting: '',
      dateOfLecture: new Date().toISOString().split('T')[0],
      courseName: '',
      courseCode: '',
      lecturerName: 'Dr. Thokoana Tsekiso',
      actualStudentsPresent: '',
      totalRegisteredStudents: '45',
      venue: '',
      scheduledTime: '',
      topicTaught: '',
      learningOutcomes: '',
      recommendations: ''
    });
  };

  return (
    <div className="form-container">
      <h3>Lecturer Reporting Form</h3>
      
      {submitted && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          Report submitted successfully!
          <button type="button" className="btn-close" onClick={() => setSubmitted(false)}></button>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="reporting-form">
        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Faculty Name</label>
              <input
                type="text"
                className="form-control"
                name="facultyName"
                value={formData.facultyName}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Class Name</label>
              <input
                type="text"
                className="form-control"
                name="className"
                value={formData.className}
                onChange={handleChange}
                placeholder="e.g., DIWA2110 - Web Development"
                required
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Week of Reporting</label>
              <select
                className="form-select"
                name="weekOfReporting"
                value={formData.weekOfReporting}
                onChange={handleChange}
                required
              >
                <option value="">Select Week</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(week => (
                  <option key={week} value={week}>Week {week}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Date of Lecture</label>
              <input
                type="date"
                className="form-control"
                name="dateOfLecture"
                value={formData.dateOfLecture}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Course Name</label>
              <input
                type="text"
                className="form-control"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                placeholder="e.g., Web Application Development"
                required
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Course Code</label>
              <input
                type="text"
                className="form-control"
                name="courseCode"
                value={formData.courseCode}
                onChange={handleChange}
                placeholder="e.g., DIWA2110"
                required
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Lecturer's Name</label>
              <input
                type="text"
                className="form-control"
                name="lecturerName"
                value={formData.lecturerName}
                onChange={handleChange}
                disabled
              />
            </div>
          </div>
          <div className="col-md-3">
            <div className="mb-3">
              <label className="form-label">Students Present</label>
              <input
                type="number"
                className="form-control"
                name="actualStudentsPresent"
                value={formData.actualStudentsPresent}
                onChange={handleChange}
                min="1"
                max="100"
                required
              />
            </div>
          </div>
          <div className="col-md-3">
            <div className="mb-3">
              <label className="form-label">Total Registered</label>
              <input
                type="number"
                className="form-control"
                name="totalRegisteredStudents"
                value={formData.totalRegisteredStudents}
                onChange={handleChange}
                disabled
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Venue</label>
              <input
                type="text"
                className="form-control"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                placeholder="e.g., Lab 301, Room 205"
                required
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Scheduled Time</label>
              <input
                type="time"
                className="form-control"
                name="scheduledTime"
                value={formData.scheduledTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Topic Taught</label>
          <textarea
            className="form-control"
            name="topicTaught"
            value={formData.topicTaught}
            onChange={handleChange}
            rows="3"
            placeholder="Describe the main topic covered in this lecture..."
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Learning Outcomes</label>
          <textarea
            className="form-control"
            name="learningOutcomes"
            value={formData.learningOutcomes}
            onChange={handleChange}
            rows="3"
            placeholder="What should students be able to do after this lecture?"
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Lecturer's Recommendations</label>
          <textarea
            className="form-control"
            name="recommendations"
            value={formData.recommendations}
            onChange={handleChange}
            rows="3"
            placeholder="Any recommendations for improvement or follow-up actions..."
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-success btn-lg">Submit Report</button>
      </form>
    </div>
  );
};

export default ReportingForm;