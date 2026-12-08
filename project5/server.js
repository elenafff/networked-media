const express = require("express");
const multer = require("multer");
const nedb = require("@seald-io/nedb");
const nunjucks = require("nunjucks");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const expressSession = require("express-session");
const nedbSession = require("nedb-promises-session-store");

const app = express();
const upload = multer({
  dest: "public/uploads",
});
// all stickynotes by the tenants
const database = new nedb({
  filename: "notes.db",
  autoload: true,
});

nunjucks.configure("views", {
  autoescape: true,
  express: app,
  noCache: true,
});

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "njk");
app.use(cookieParser());
// when the database count is empty
database.count({}, (err, count) => {
  if (count === 0) {
    // insert the welcome note to the archive
    database.insert({
      message: "Welcome! You are the first tenant here.",
      name: "Host",
      timestamp: Date.now(),
    });
  }
});

// letter envelope
app.get("/", (req, res) => {
  if (req.cookies.tenantNumber) {
    res.render("home.njk", {
      tenantNumber: req.cookies.tenantNumber,
      visited: true,
    });
  } else {
    database.count({}, (err, count) => {
      let newTenantNumber = count;
      res.cookie("tenantNumber", newTenantNumber, {
        expires: new Date(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000),
      });
      res.render("home.njk", {
        tenantNumber: newTenantNumber,
        visited: false,
      });
    });
  }
});

// entry
app.get("/entry", (req, res) => {
  res.render("entry.njk");
});

// kitchen
app.get("/kitchen", (req, res) => {
  database.find({}, (err, allNotes) => {
    let lastNote = allNotes[0];

    // compare with the last note, find the newst one
    for (let note of allNotes) {
      if (note.timestamp > lastNote.timestamp) {
        lastNote = note;
      }
    }
    res.render("kitchen.njk", { lastNote: lastNote });
  });
});

// living room
app.get("/living-room", (req, res) => {
  res.render("living-room.njk");
});

// bedroom
app.get("/bedroom", (req, res) => {
  res.render("bedroom.njk");
});

// wifi password connecting
app.post("/connect", (req, res) => {
  let password = req.body.password.trim();

  if (password === "Momopeach0711") {
    res.redirect("/leave-note");
  } else {
    res.render("living-room.njk", { error: "Incorrect password. Try again." });
  }
});
// leave note page
app.get("/leave-note", (req, res) => {
  // left notes before
  if (req.cookies.leftNote === "yes") {
    res.redirect("/archive");
    return;
  }
  res.render("leave-note.njk");
});

// move in --> entry
app.post("/move-in", (req, res) => {
  res.cookie("tenantName", req.body.tenantName, {
    expires: new Date(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000),
  });
  res.redirect("/entry");
});

// submitting notes
app.post("/submit-note", (req, res) => {
  // adding note and store data in the database
  let noteToBeAdded = {
    message: req.body.message,
    name: req.cookies.tenantName,
    tenantNumber: req.cookies.tenantNumber,
    timestamp: Date.now(),
  };

  database.insert(noteToBeAdded, (err, insertedNote) => {
    res.cookie("leftNote", "yes", {
      expires: new Date(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000),
    });
    res.redirect("/archive");
  });
});

app.get("/archive", (req, res) => {
  database.find({}, (err, allNotes) => {
    res.render("archive.njk", { allNotes: allNotes });
  });
});

app.listen(6005, () => {
  console.log(`http://localhost:6005`);
});
