// index.js
const express = require("express");
const mongoose = require("mongoose");
const { Course, Student } = require("./static/schema"); // adjust path if needed

const app = express();
app.use(express.json());

// ✅ Connect to MongoDB (change URI if using Atlas or local MongoDB)
mongoose
  .connect("mongodb://127.0.0.1:27017/course_enrollment", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ----------------------
// ROUTES
// ----------------------

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Course Enrollment API is running");
});

// Create a new course
app.post("/courses", async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Create a new student
app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// List all students with their enrolled courses
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().populate("courses");
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------
// START SERVER
// ----------------------
const PORT = process.env.PORT || 4000; // switched from 3010 to 4000
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
