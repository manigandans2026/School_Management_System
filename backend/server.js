import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendPath = path.join(__dirname, '../frontend');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/school_db';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // support large payloads for DB sync
app.use(express.static(frontendPath)); // Serve static files from frontend folder

// MongoDB Connection
console.log('Connecting to:', MONGODB_URI.replace(/\/\/.*@/, '//****@'));
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Successfully connected to MongoDB.'))
  .catch(err => {
    console.error('Error connecting to MongoDB:', err.message);
    console.log('Ensure MongoDB is running or configure MONGODB_URI in .env');
  });

// Schema definition matching initialDB
const schoolDbSchema = new mongoose.Schema({
  key: { type: String, default: 'main_db', unique: true },
  settings: {
    schoolName: String,
    schoolLogo: String,
    academicYear: String,
    adminPass: String,
    notifEmail: Boolean,
    notifSms: Boolean
  },
  principal: {
    name: String,
    email: String,
    phone: String,
    pass: String
  },
  teachers: Array,
  students: Array,
  parents: Array,
  classes: Array,
  subjects: Array,
  announcements: Array,
  registrations: Array,
  messages: Array,
  homework: Array,
  examResults: Array,
  fees: Array,
  materials: Array
}, { timestamps: true });

const SchoolDatabase = mongoose.model('SchoolDatabase', schoolDbSchema);

// Default Initial Mock Database (with user-requested passwords)
const initialDB = {
  settings: {
    schoolName: "Welcome to the Smart School Management System",
    schoolLogo: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&auto=format&fit=crop&q=60",
    academicYear: "2026-2027",
    adminPass: "admin123",
    notifEmail: true,
    notifSms: true
  },
  principal: {
    name: "Dr. Arthur Pendragon",
    email: "principal@apex.edu",
    phone: "9898989898",
    pass: "principal23"
  },
  teachers: [
    { id: "T101", name: "David Miller", email: "david.miller@apex.edu", phone: "9876543210", dept: "Science", qual: "Ph.D. in Physics", subjects: "Physics, Chemistry", active: true, pass: "123" },
    { id: "T102", name: "Sarah Connor", email: "sarah.connor@apex.edu", phone: "9876543211", dept: "Mathematics", qual: "M.Sc. Mathematics", subjects: "Algebra, Calculus", active: true, pass: "123" },
    { id: "T103", name: "Robert Downey", email: "robert.d@apex.edu", phone: "9876543212", dept: "English", qual: "M.A. English Literature", subjects: "English Grammar, Literature", active: false, pass: "123" }
  ],
  students: [
    { id: "S201", name: "Alex Mercer", roll: "21", class: "Class 10", section: "A", parent: "Thomas Mercer", email: "alex.mercer@gmail.com", phone: "8765432101", pass: "123" },
    { id: "S202", name: "Emma Watson", roll: "12", class: "Class 10", section: "B", parent: "Chris Watson", email: "emma.watson@gmail.com", phone: "8765432102", pass: "123" },
    { id: "S203", name: "Bruce Wayne", roll: "01", class: "Class 12", section: "A", parent: "Alfred Pennyworth", email: "bruce.wayne@gmail.com", phone: "8765432103", pass: "123" }
  ],
  parents: [
    { id: "P301", name: "Thomas Mercer", email: "thomas.mercer@gmail.com", phone: "7654321098", student: "Alex Mercer", relationship: "Father", pass: "123" },
    { id: "P302", name: "Chris Watson", email: "chris.watson@gmail.com", phone: "7654321099", student: "Emma Watson", relationship: "Father", pass: "123" },
    { id: "P303", name: "Alfred Pennyworth", email: "alfred.p@gmail.com", phone: "7654321100", student: "Bruce Wayne", relationship: "Guardian", pass: "123" }
  ],
  classes: [
    { className: "Class 10", sections: ["A", "B"], classTeacher: "Sarah Connor" },
    { className: "Class 12", sections: ["A"], classTeacher: "David Miller" }
  ],
  subjects: [
    { name: "Physics", teacher: "David Miller" },
    { name: "Chemistry", teacher: "David Miller" },
    { name: "Algebra", teacher: "Sarah Connor" },
    { name: "Calculus", teacher: "Sarah Connor" },
    { name: "English Literature", teacher: "Robert Downey" }
  ],
  announcements: [
    { id: "A401", title: "Annual Science Exhibition 2026", content: "All classes from 9 to 12 are invited to present their science models on 25th July. Winners will receive cash awards.", recipients: "All", date: "2026-07-08", file: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=60" },
    { id: "A402", title: "Parent-Teacher Meeting", content: "PTM will be conducted this Saturday from 9:00 AM to 1:00 PM to review performance.", recipients: "Parents", date: "2026-07-09", file: "" }
  ],
  registrations: [
    { name: "Alex Mercer", role: "Student", date: "2026-07-08" },
    { name: "Thomas Mercer", role: "Parent", date: "2026-07-08" },
    { name: "Sarah Connor", role: "Teacher", date: "2026-07-09" }
  ],
  messages: [
    { from: "David Miller", to: "Thomas Mercer", text: "Please complete Worksheet 5 and submit by the due date.", timestamp: "2h ago" },
    { from: "Thomas Mercer", to: "David Miller", text: "Sure, Alex is working on it.", timestamp: "1h ago" }
  ],
  homework: [
    { id: "HW1", title: "Mathematics - Worksheet 5", class: "Class 10", due: "2026-07-20", status: "Pending", subject: "Algebra" },
    { id: "HW2", title: "Science - Project Report", class: "Class 10", due: "2026-07-22", status: "Pending", subject: "Physics" },
    { id: "HW3", title: "English - Essay Writing", class: "Class 10", due: "2026-07-25", status: "Submitted", subject: "English Literature" }
  ],
  examResults: [
    { studentName: "Alex Mercer", examName: "Final Exam 2026", subject: "Mathematics", marks: 85, total: 100, grade: "A", status: "Passed" },
    { studentName: "Alex Mercer", examName: "Final Exam 2026", subject: "Science", marks: 78, total: 100, grade: "B+", status: "Passed" },
    { studentName: "Alex Mercer", examName: "Final Exam 2026", subject: "English", marks: 88, total: 100, grade: "A", status: "Passed" }
  ],
  fees: [
    { studentName: "Alex Mercer", type: "Tuition Fee", due: "2026-07-31", amount: "$120.00", status: "Paid" },
    { studentName: "Alex Mercer", type: "Transport Fee", due: "2026-07-31", amount: "$40.00", status: "Paid" },
    { studentName: "Alex Mercer", type: "Library Fee", due: "2026-07-31", amount: "$20.00", status: "Pending" }
  ],
  materials: [
    { title: "Algebra Lesson notes.pdf", link: "#", date: "2026-07-09" },
    { title: "Physics chapter 2 study notes.pdf", link: "#", date: "2026-07-10" }
  ]
};

// API Endpoints
app.get('/api/db', async (req, res) => {
  try {
    let data = await SchoolDatabase.findOne({ key: 'main_db' });
    if (!data) {
      console.log('First time setup: seeding default database to MongoDB...');
      data = new SchoolDatabase({ key: 'main_db', ...initialDB });
      await data.save();
    }
    res.json(data);
  } catch (error) {
    console.error('Error fetching database:', error);
    res.status(500).json({ error: 'Internal server error while retrieving database' });
  }
});

app.post('/api/db', async (req, res) => {
  try {
    const updatedData = req.body;
    let data = await SchoolDatabase.findOne({ key: 'main_db' });
    if (!data) {
      data = new SchoolDatabase({ key: 'main_db', ...updatedData });
    } else {
      // Update fields
      data.settings = updatedData.settings || data.settings;
      data.principal = updatedData.principal || data.principal;
      data.teachers = updatedData.teachers || data.teachers;
      data.students = updatedData.students || data.students;
      data.parents = updatedData.parents || data.parents;
      data.classes = updatedData.classes || data.classes;
      data.subjects = updatedData.subjects || data.subjects;
      data.announcements = updatedData.announcements || data.announcements;
      data.registrations = updatedData.registrations || data.registrations;
      data.messages = updatedData.messages || data.messages;
      data.homework = updatedData.homework || data.homework;
      data.examResults = updatedData.examResults || data.examResults;
      data.fees = updatedData.fees || data.fees;
      data.materials = updatedData.materials || data.materials;
    }
    await data.save();
    res.json({ success: true, message: 'Database saved successfully.' });
  } catch (error) {
    console.error('Error saving database:', error);
    res.status(500).json({ error: 'Internal server error while saving database' });
  }
});

// Fallback to index.html for SPA router (if user accesses subroutes)
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
