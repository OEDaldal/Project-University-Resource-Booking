// All routes related to authentication and user identity

const express = require("express");
const bcrypt = require("bcrypt"); // Library to hash/compare passwords
const jwt = require("jsonwebtoken"); // Library to create/verify JWT tokens - JSON Web Token represents user id between front and back end
const { db } = require("../db"); // SQLite DB connection

const router = express.Router();

// Secret used to sign JWT tokens.
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

// Cookie that will store the JWT.
const TOKEN_COOKIE_NAME = "campusbook_token";

// Create a JWT for a given user object.
function createToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// Send the JWT as an HTTP-only cookie.
function sendAuthCookie(res, token) {
  res.cookie(TOKEN_COOKIE_NAME, token, {
    httpOnly: true, // JS in the browser can't read it
    sameSite: "lax", // CSRF protection
    secure: false, // true when using HTTPS in production
    maxAge: 7 * 24 * 60 * 60 * 1000, // Cookie lasts 7 days
  });
}

/**
 * Helper: read & verify JWT from cookie, return payload or null.
 */
function decodeTokenFromRequest(req) {
  const token = req.cookies[TOKEN_COOKIE_NAME];
  if (!token) return null;

  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

// POST /api/auth/signup
// Creates a new user, stores hashed password, returns user + sets auth cookie.
router.post("/signup", (req, res) => {
  const {
    firstName,
    lastName,
    username,
    email,
    password,
    role = "student",
  } = req.body;

  console.log("SIGNUP REQUEST BODY:", req.body);

  // Ensure all required fields are present.
  if (!firstName || !lastName || !username || !email || !password) {
    return res.status(400).json({ error: "missing_fields" });
  }

  // Validate allowed roles to avoid arbitrary values in DB.
  // Update: Admin excluded as signup as admin shouldnt be allowed
  if (!["student", "faculty"].includes(role)) {
    return res.status(400).json({ error: "invalid_role" });
  }

  const normalizedUsername = username.trim().toLowerCase();

  // First check if username OR email is already taken.
  db.get(
    "SELECT id FROM users WHERE username = ? OR email = ?",
    [normalizedUsername, email],
    (err, existing) => {
      if (err) {
        console.error("DB error (signup lookup):", err);
        return res.status(500).json({ error: "db_error" });
      }

      if (existing) {
        return res.status(409).json({ error: "user_exists" });
      }

      // If not taken, hash the password with bcrypt before storing.
      bcrypt.hash(password, 10, (hashErr, hash) => {
        if (hashErr) {
          console.error("Hash error:", hashErr);
          return res.status(500).json({ error: "hash_error" });
        }

        // Insert new user into the DB.
        db.run(
          `
          INSERT INTO users (username, email, password_hash, first_name, last_name, role)
          VALUES (?, ?, ?, ?, ?, ?)
        `,
          [normalizedUsername, email, hash, firstName, lastName, role],
          function (insertErr) {
            if (insertErr) {
              console.error("DB error (insert user):", insertErr);
              return res.status(500).json({ error: "db_insert_error" });
            }

            // this.lastID is the new user's ID.
            const user = {
              id: this.lastID,
              username: normalizedUsername,
              email,
              firstName,
              lastName,
              role,
            };

            // Create a JWT and send it as a cookie.
            const token = createToken(user);
            sendAuthCookie(res, token);

            // Respond with user details .
            return res.status(201).json({ user });
          }
        );
      });
    }
  );
});

// POST /api/auth/login
// Verifies credentials, returns user + sets auth cookie.
router.post("/login", (req, res) => {
  const { username, password, role } = req.body;
  console.log("LOGIN REQUEST BODY:", req.body);

  // Validate input.
  if (!username || !password) {
    return res.status(400).json({ error: "missing_fields" });
  }

  const normalizedUsername = username.trim().toLowerCase();

  // Find user by username.
  db.get(
    "SELECT * FROM users WHERE username = ?",
    [normalizedUsername],
    (err, user) => {
      if (err) {
        console.error("DB error (login lookup):", err);
        return res.status(500).json({ error: "db_error" });
      }

      if (!user) {
        // No such user.
        return res.status(401).json({ error: "invalid_credentials" });
      }

      // If frontend sends a role, ensure it matches user's role.
      if (role && user.role !== role) {
        return res.status(403).json({ error: "role_mismatch" });
      }

      // Compare provided password with stored password hash.
      bcrypt.compare(password, user.password_hash, (cmpErr, same) => {
        if (cmpErr) {
          console.error("Compare error:", cmpErr);
          return res.status(500).json({ error: "compare_error" });
        }

        if (!same) {
          // Password incorrect.
          return res.status(401).json({ error: "invalid_credentials" });
        }

        // Build a safe user object without password_hash.
        const safeUser = {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.first_name,
          lastName: user.last_name,
          role: user.role,
        };

        // Create JWT and send as cookie.
        const token = createToken(safeUser);
        sendAuthCookie(res, token);

        // Return user data to the frontend.
        return res.json({ user: safeUser });
      });
    }
  );
});

/**
 * GET /api/auth/me (Persistent login)
 * Returns the currently logged-in user based on the JWT cookie.
 */
router.get("/me", (req, res) => {
  // Read token from cookie.
  const token = req.cookies[TOKEN_COOKIE_NAME];
  console.log("ME REQUEST COOKIE:", req.cookies.campusbook_token);

  if (!token) {
    // No token : not logged in.
    return res.status(401).json({ user: null });
  }

  // Verify token signature and expiration.
  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) {
      // Expired or invalid token.
      return res.status(401).json({ user: null });
    }

    const { id } = payload;

    // Look up the user in DB to get fresh data.
    db.get(
      "SELECT id, username, email, first_name, last_name, role FROM users WHERE id = ?",
      [id],
      (dbErr, user) => {
        if (dbErr) {
          console.error("DB error (me):", dbErr);
          return res.status(500).json({ error: "db_error" });
        }

        if (!user) {
          // Token refers to a user that no longer exists.
          return res.status(404).json({ user: null });
        }

        const safeUser = {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.first_name,
          lastName: user.last_name,
          role: user.role,
        };

        return res.json({ user: safeUser });
      }
    );
  });
});

/**
 * PATCH /api/auth/me
 * Update the current user's profile (username, email, firstName, lastName).
 */
router.patch("/me", (req, res) => {
  const payload = decodeTokenFromRequest(req);
  if (!payload) {
    return res.status(401).json({ error: "unauthorized" });
  }

  const userId = payload.id;
  const { username, email, firstName, lastName } = req.body || {};

  // Fetch current user to compare & build updated values
  db.get("SELECT * FROM users WHERE id = ?", [userId], (err, user) => {
    if (err) {
      console.error("DB error (patch me lookup):", err);
      return res.status(500).json({ error: "db_error" });
    }

    if (!user) {
      return res.status(404).json({ error: "user_not_found" });
    }

    const currentUsername = user.username;
    const currentEmail = user.email || null;
    const currentFirst = user.first_name || "";
    const currentLast = user.last_name || "";

    const nextUsername =
      typeof username === "string" && username.trim()
        ? username.trim().toLowerCase()
        : currentUsername;

    const nextEmail =
      typeof email === "string" && email.trim() ? email.trim() : currentEmail;

    const nextFirst =
      typeof firstName === "string" && firstName.trim()
        ? firstName.trim()
        : currentFirst;

    const nextLast =
      typeof lastName === "string" && lastName.trim()
        ? lastName.trim()
        : currentLast;

    // Basic validation
    if (!nextUsername) {
      return res.status(400).json({ error: "username_required" });
    }
    if (nextEmail && !/\S+@\S+\.\S+/.test(nextEmail)) {
      return res.status(400).json({ error: "invalid_email" });
    }

    // Check for username conflict if it changed
    const checkUsername = (cb) => {
      if (nextUsername === currentUsername) return cb(null);
      db.get(
        "SELECT id FROM users WHERE username = ? AND id != ?",
        [nextUsername, userId],
        (uErr, existing) => {
          if (uErr) return cb(uErr);
          if (existing) return cb(new Error("username_taken"));
          return cb(null);
        }
      );
    };

    // Check for email conflict if it changed and not null
    const checkEmail = (cb) => {
      if (!nextEmail || nextEmail === currentEmail) return cb(null);
      db.get(
        "SELECT id FROM users WHERE email = ? AND id != ?",
        [nextEmail, userId],
        (eErr, existing) => {
          if (eErr) return cb(eErr);
          if (existing) return cb(new Error("email_taken"));
          return cb(null);
        }
      );
    };

    checkUsername((uErr) => {
      if (uErr) {
        if (uErr.message === "username_taken") {
          return res.status(409).json({ error: "username_taken" });
        }
        console.error("DB error (username check):", uErr);
        return res.status(500).json({ error: "db_error" });
      }

      checkEmail((eErr) => {
        if (eErr) {
          if (eErr.message === "email_taken") {
            return res.status(409).json({ error: "email_taken" });
          }
          console.error("DB error (email check):", eErr);
          return res.status(500).json({ error: "db_error" });
        }

        // Perform the update
        db.run(
          `
          UPDATE users
          SET username = ?, email = ?, first_name = ?, last_name = ?
          WHERE id = ?
        `,
          [nextUsername, nextEmail, nextFirst, nextLast, userId],
          function (updateErr) {
            if (updateErr) {
              console.error("DB error (update me):", updateErr);
              return res.status(500).json({ error: "db_error" });
            }

            const safeUser = {
              id: userId,
              username: nextUsername,
              email: nextEmail,
              firstName: nextFirst,
              lastName: nextLast,
              role: user.role,
            };

            // Refresh JWT cookie with updated username/role
            const newToken = createToken(safeUser);
            sendAuthCookie(res, newToken);

            return res.json({ message: "updated", user: safeUser });
          }
        );
      });
    });
  });
});

/**
 * POST /api/auth/verify-password
 * Verify the current user's password.
 */
router.post("/verify-password", (req, res) => {
  const payload = decodeTokenFromRequest(req);
  if (!payload) {
    return res.status(401).json({ ok: false, error: "unauthorized" });
  }

  const userId = payload.id;
  const { password } = req.body || {};

  if (!password) {
    return res.status(400).json({ ok: false, error: "missing_password" });
  }

  db.get(
    "SELECT password_hash FROM users WHERE id = ?",
    [userId],
    (err, user) => {
      if (err) {
        console.error("DB error (verify-password):", err);
        return res.status(500).json({ ok: false, error: "db_error" });
      }

      if (!user) {
        return res.status(404).json({ ok: false, error: "user_not_found" });
      }

      bcrypt.compare(password, user.password_hash, (cmpErr, same) => {
        if (cmpErr) {
          console.error("Compare error (verify-password):", cmpErr);
          return res.status(500).json({ ok: false, error: "compare_error" });
        }

        if (!same) {
          return res.json({ ok: false });
        }

        return res.json({ ok: true });
      });
    }
  );
});

/**
 * POST /api/auth/logout
 * Clears the auth cookie to effectively log out.
 */
router.post("/logout", (req, res) => {
  // Remove the cookie from the browser.
  res.clearCookie(TOKEN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  return res.json({ message: "logged_out" });
});

module.exports = router;
