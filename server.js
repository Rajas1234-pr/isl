const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Path for users.json file
const dbPath = path.join(__dirname, "users.json");

// Load users
function loadUsers() {
  try {
    if (!fs.existsSync(dbPath)) return [];
    return JSON.parse(fs.readFileSync(dbPath, "utf8") || "[]");
  } catch (error) {
    console.error("Error reading users.json:", error);
    return [];
  }
}

// Save users
function saveUsers(users) {
  fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
}

// ---------------- Login + Signup Route ----------------
app.post("/auth", (req, res) => {
  let { fullname, email, contact, password } = req.body;

  if (!email || !password) {
    return res.json({ success: false, message: "Email and password required" });
  }

  let users = loadUsers();
  let user = users.find(u => u.email === email);

  if (user) {
    // If user exists, check password
    if (user.password === password) {
      return res.json({ success: true, message: "Login successful!" });
    } else {
      return res.json({ success: false, message: "Wrong password" });
    }
  } else {
    // If user does not exist → Sign up automatically
    if (!fullname || !contact) {
      return res.json({
        success: false,
        message: "New user requires fullname & contact for signup"
      });
    }

    const newUser = {
      id: Date.now(),
      fullname,
      email,
      contact,
      password
    };

    users.push(newUser);
    saveUsers(users);

    return res.json({ success: true, message: "User not found, signed up successfully!" });
  }
});

// ---------------- Start Server ----------------
app.listen(4000, () => console.log(" Server running on http://localhost:4000"));
