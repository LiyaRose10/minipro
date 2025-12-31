require("dotenv").config(); // Load .env

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// -------------------- MYSQL CONNECTION --------------------
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) return console.log("DB connection error:", err);
  console.log("MySQL connected!");
});

// -------------------- NODEMAILER --------------------
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// -------------------- REGISTER --------------------
app.post("/register", async (req, res) => {
  const { name, email, username, password } = req.body;

  if (!name || !email || !username || !password)
    return res.status(400).send({ message: "All fields are required" });

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Explicitly set is_verified to 0 on insert
    const insertQuery =
      "INSERT INTO users (name, email, username, password, otp, is_verified) VALUES (?, ?, ?, ?, ?, 0)";

    db.query(
      insertQuery,
      [name, email, username, hashedPassword, otp],
      (err, result) => {
        if (err) {
          console.log("DB insert error:", err);
          // Duplicate entry may come as ER_DUP_ENTRY
          if (err.code === "ER_DUP_ENTRY")
            return res
              .status(400)
              .send({ message: "Username or email already exists" });

          return res.status(500).send({ message: "Registration failed" });
        }

        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: email,
          subject: "Your OTP Code",
          text: `Hello ${name},\nYour OTP for registration is: ${otp}`
        };

        transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
            console.log("Email error:", error);
            // If email failed, you may want to remove the user row; for now inform client.
            return res.status(500).send({ message: "Failed to send OTP" });
          }

          console.log("OTP sent:", info.response);
          // Return username also so frontend can use it reliably
          res.send({
            message: "Registered successfully! Check your email for OTP.",
            username: username
          });
        });
      }
    );
  } catch (err) {
    console.log("Server error:", err);
    res.status(500).send({ message: "Server error" });
  }
});

// -------------------- VERIFY OTP --------------------
app.post("/verify-otp", (req, res) => {
  const { username, otp } = req.body;

  if (!username || !otp)
    return res.status(400).send({ message: "Username and OTP required" });

  const selectQuery = "SELECT * FROM users WHERE username = ? AND otp = ?";

  db.query(selectQuery, [username, otp], (err, results) => {
    if (err) {
      console.log("DB select error:", err);
      return res.status(500).send({ message: "Server error" });
    }

    if (results.length === 0) return res.status(400).send({ message: "Invalid OTP" });

    const updateQuery = "UPDATE users SET is_verified = 1, otp = NULL WHERE username = ?";

    db.query(updateQuery, [username], (err2) => {
      if (err2) {
        console.log("DB update error:", err2);
        return res.status(500).send({ message: "Failed to verify OTP" });
      }
      res.send({ message: "Account verified successfully!" });
    });
  });
});

// -------------------- RESEND OTP --------------------
app.post("/resend-otp", (req, res) => {
  const { username } = req.body;

  if (!username)
    return res.status(400).send({ message: "Username required" });

  // Fetch user details
  const selectQuery = "SELECT * FROM users WHERE username = ?";
  db.query(selectQuery, [username], (err, results) => {
    if (err) {
      console.log("DB error:", err);
      return res.status(500).send({ message: "Server error" });
    }

    if (results.length === 0)
      return res.status(404).send({ message: "User not found" });

    const user = results[0];

    // Generate new OTP
    const newOtp = Math.floor(100000 + Math.random() * 900000);

    const updateQuery = "UPDATE users SET otp = ? WHERE username = ?";
    db.query(updateQuery, [newOtp, username], (err2) => {
      if (err2) {
        console.log("DB update error:", err2);
        return res.status(500).send({ message: "Failed to generate new OTP" });
      }

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Your New OTP Code",
        text: `Hello ${user.name},\nYour new OTP code is: ${newOtp}`
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.log("Email error:", error);
          return res.status(500).send({ message: "Failed to send OTP email" });
        }

        console.log("New OTP sent:", info.response);
        res.send({ message: "New OTP sent to your email!" });
      });
    });
  });
});


// -------------------- LOGIN --------------------
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).send({ message: "Username and password required" });

  const selectQuery = "SELECT * FROM users WHERE username = ?";

  db.query(selectQuery, [username], async (err, results) => {
    if (err) {
      console.log("DB select error:", err);
      return res.status(500).send({ message: "Server error" });
    }

    if (results.length === 0) return res.status(401).send({ message: "Invalid credentials" });

    const user = results[0];

    // If not verified, send explicit message (frontend will redirect to OTP page)
    if (user.is_verified === 0)
      return res.status(401).send({ message: "Please verify your account with OTP first" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).send({ message: "Invalid credentials" });

    // Include is_verified in response so frontend can rely on it
    res.send({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
        is_verified: user.is_verified
      }
    });
  });
});

// -------------------- SERVER --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
