const express = require("express");
const bcrypt = require("bcrypt");
const session = require("express-session");
require("dotenv").config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // change to true when using HTTPS
      maxAge: 1000 * 60 * 60
    }
  })
);

app.use(express.static("public"));

app.post("/admin/login", async (req, res) => {
  const { username, password } = req.body;

  if (username !== process.env.ADMIN_USERNAME) {
    return res.status(401).send("Invalid username or password");
  }

  const passwordCorrect = await bcrypt.compare(
    password,
    process.env.ADMIN_PASSWORD_HASH
  );

  if (!passwordCorrect) {
    return res.status(401).send("Invalid username or password");
  }

  req.session.isAdmin = true;

  res.redirect("/admin.html");
});

function requireAdmin(req, res, next) {
  if (!req.session.isAdmin) {
    return res.status(401).send("Unauthorized");
  }

  next();
}

app.get("/admin/data", requireAdmin, (req, res) => {
  res.json({
    message: "Welcome to the admin area!"
  });
});

app.post("/admin/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login.html");
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});