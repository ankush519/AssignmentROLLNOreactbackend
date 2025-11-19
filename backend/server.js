const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const USERS_FILE = "./users.json";

// Signup API
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  const users = JSON.parse(fs.readFileSync(USERS_FILE));

  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ username, password });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({ message: "Signup successful" });
});

// Login API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const users = JSON.parse(fs.readFileSync(USERS_FILE));

  const found = users.find(u => u.username === username && u.password === password);

  if (!found) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  res.json({ message: "Login successful" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
