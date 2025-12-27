const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// 🔐 MongoDB connection URL (ENCODED PASSWORD)
const MONGO_URL =
  "mongodb+srv://fabric_user:Yash%401214@cluster0.adebfus.mongodb.net/attendanceDB?appName=Cluster0";

// Connect MongoDB
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Example Schema
const StudentSchema = new mongoose.Schema({
  name: String,
  rollNo: Number,
  present: Boolean,
});

const Student = mongoose.model("Student", StudentSchema);

// 🔹 TEST API
app.get("/", (req, res) => {
  res.send("MongoDB → Node API is running 🚀");
});

// 🔹 GET DATA (Fabric will use this)
app.get("/students", async (req, res) => {
  try {
    const data = await Student.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔹 ADD DATA (Optional)
app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
