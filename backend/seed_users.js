const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcrypt");
const path = require("path");
require("dotenv").config();

const dbFileName = process.env.DB_PATH || "campusbook.db";
const dbPath = path.isAbsolute(dbFileName)
  ? dbFileName
  : path.join(__dirname, dbFileName);

const db = new sqlite3.Database(dbPath);

const usersToSeed = [
  {
    username: "admin",
    email: "admin@campusbook.com",
    password: "admin",
    firstName: "System",
    lastName: "Admin",
    role: "admin"
  },
  {
    username: "student",
    email: "student@campusbook.com",
    password: "password",
    firstName: "Test",
    lastName: "Student",
    role: "student"
  }
];

async function seedUsers() {
  console.log("Seeding users...");

  for (const user of usersToSeed) {
    try {
      const hash = await bcrypt.hash(user.password, 10);
      
      await new Promise((resolve, reject) => {
        // Check if user exists
        db.get("SELECT id FROM users WHERE username = ?", [user.username], (err, row) => {
          if (err) return reject(err);

          if (row) {
            // Update existing user
            db.run(
              `UPDATE users SET email = ?, password_hash = ?, first_name = ?, last_name = ?, role = ? WHERE username = ?`,
              [user.email, hash, user.firstName, user.lastName, user.role, user.username],
              function(err) {
                if (err) return reject(err);
                console.log(`Updated existing user: ${user.username}`);
                resolve();
              }
            );
          } else {
            // Insert new user
            db.run(
              `INSERT INTO users (username, email, password_hash, first_name, last_name, role) VALUES (?, ?, ?, ?, ?, ?)`,
              [user.username, user.email, hash, user.firstName, user.lastName, user.role],
              function(err) {
                if (err) return reject(err);
                console.log(`Created new user: ${user.username}`);
                resolve();
              }
            );
          }
        });
      });
    } catch (error) {
      console.error(`Error processing user ${user.username}:`, error);
    }
  }

  console.log("Seeding complete.");
  db.close();
}

seedUsers();
