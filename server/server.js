import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock data storage (in production, use a real database)
let users = [
  { id: 1, email: 'lecturer@luct.ac.ls', password: 'password', role: 'lecturer', name: 'Dr. Thokoana Tsekiso' },
  { id: 2, email: 'student@luct.ac.ls', password: 'password', role: 'student', name: 'Student User' },
  { id: 3, email: 'prl@luct.ac.ls', password: 'password', role: 'prl', name: 'Principal Lecturer' },
  { id: 4, email: 'pl@luct.ac.ls', password: 'password', role: 'pl', name: 'Program Leader' }
];

let reports = [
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

let courses = [
  {
    id: 1,
    courseCode: 'DIWA2110',
    courseName: 'Web Application Development',
    credits: 3,
    semester: 1,
    lecturer: 'Dr. Thokoana Tsekiso',
    stream: 'ICT',
    description: 'Modern web development using React, Node.js, and databases',
    status: 'Active',
    enrolledStudents: 45
  }
];

// API Routes

// Auth routes
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    res.json({ 
      success: true, 
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name
      }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Reports routes
app.get('/api/reports', (req, res) => {
  const { role, userId } = req.query;
  
  let filteredReports = reports;
  
  if (role === 'lecturer') {
    const user = users.find(u => u.id === parseInt(userId));
    if (user) {
      filteredReports = reports.filter(report => report.lecturerName === user.name);
    }
  }
  
  res.json({ success: true, reports: filteredReports });
});

app.post('/api/reports', (req, res) => {
  const report = req.body;
  const newReport = {
    id: reports.length + 1,
    ...report,
    status: 'Submitted',
    submittedDate: new Date().toISOString()
  };
  
  reports.push(newReport);
  res.json({ success: true, report: newReport });
});

app.put('/api/reports/:id/feedback', (req, res) => {
  const { id } = req.params;
  const { feedback, status } = req.body;
  
  const reportIndex = reports.findIndex(r => r.id === parseInt(id));
  if (reportIndex !== -1) {
    reports[reportIndex].feedback = feedback;
    reports[reportIndex].status = status;
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false, message: 'Report not found' });
  }
});

// Courses routes
app.get('/api/courses', (req, res) => {
  res.json({ success: true, courses });
});

app.post('/api/courses', (req, res) => {
  const course = req.body;
  const newCourse = {
    id: courses.length + 1,
    ...course,
    status: 'Active',
    enrolledStudents: 0
  };
  
  courses.push(newCourse);
  res.json({ success: true, course: newCourse });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../build')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});