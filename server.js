const express = require("express");

const app = express();
const PORT = 8000;

app.get("/", (req, res) => {
  res.send(`
    <h1>🎓 Student Management System</h1>
    <h3>Student Details</h3>

    <ul>
      <li>ID: 1</li>
      <li>Name: Rahul</li>
      <li>Course: B.Tech</li>
    </ul>

    <p>Welcome to Student Management System Project.</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});