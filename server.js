const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const SECRET = "studentsecret";

app.get("/", (req, res) => {
  res.send("Student Notes API Running");
});

app.post("/signin", (req, res) => {

  const { username, password } = req.body;

  if (username === "student" && password === "notes123") {

    const token = jwt.sign(
      { username },
      SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Login Successful",
      token
    });
  }

  res.status(401).json({
    message: "Invalid Login"
  });
});

function authenticate(req, res, next) {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({
      message: "Access Denied"
    });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET, (err, user) => {

    if (err) {
      return res.status(401).json({
        message: "Token Invalid"
      });
    }

    req.user = user;

    next();
  });
}

app.get("/notes", authenticate, (req, res) => {

  res.json([
    {
      subject: "Cloud Computing",
      note: "JWT Authentication implemented"
    },
    {
      subject: "DevOps",
      note: "Docker container created"
    }
  ]);
});

app.listen(4000, () => {
  console.log("Server started on port 4000");
});

module.exports = app;