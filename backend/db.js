// db.js is responsible for connecting to the SQLite database and creating tables if they don't exist.

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Update: Switch to dynamic DB path so the database location can be changed via .env.
// Avoids hardcoding backend/campusbook.db to make deployment easier.
const dbFileName = process.env.DB_PATH || "campusbook.db";

// Support both absolute and relative DB paths to improve deployment flexibility.
// If DB_PATH is an absolute path, use it directly; otherwise join it with __dirname.
const dbPath = path.isAbsolute(dbFileName)
  ? dbFileName
  : path.join(__dirname, dbFileName);

// Create a connection to the SQLite database file.
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to SQLite database at:", dbPath);

    db.run("PRAGMA foreign_keys = ON;", (pragmaErr) => {
      if (pragmaErr) {
        console.error("Error enabling foreign keys:", pragmaErr.message);
      } else {
        console.log("Foreign key support enabled.");
      }
    });
  }
});

function initializeDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('student', 'faculty', 'admin')),
        created_at DATETIME DEFAULT (datetime('now', 'localtime'))
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS resources (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        tags TEXT,
        capacity INTEGER NOT NULL,
        image_url TEXT,
        location TEXT NOT NULL,
        is_available INTEGER DEFAULT 1,
        description TEXT,
        created_at DATETIME DEFAULT (datetime('now', 'localtime'))
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        resource_id INTEGER NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        purpose TEXT,
        status TEXT NOT NULL CHECK(status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
        created_at DATETIME DEFAULT (datetime('now', 'localtime')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS unavailability (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        resource_id INTEGER NOT NULL,
        date TEXT NOT NULL,
        start_time TEXT,
        end_time TEXT,
        reason TEXT,
        FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE
      )
    `);

    console.log("Database tables initialized");
  });
}

module.exports = { db, initializeDatabase };
