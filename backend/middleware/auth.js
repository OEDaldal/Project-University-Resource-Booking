const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const TOKEN_COOKIE_NAME = "campusbook_token";

// Extract and verify JWT from cookie, attach user to req
function requireAuth(req, res, next) {
  const token = req.cookies[TOKEN_COOKIE_NAME];

  if (!token) {
    return res.status(401).json({ error: "unauthorized" });
  }

  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) {
      return res.status(401).json({ error: "invalid_token" });
    }

    req.user = {
      id: payload.id,
      username: payload.username,
      role: payload.role
    };

    next();
  });
}

// Check if authenticated user is admin
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "forbidden" });
  }
  next();
}

module.exports = { requireAuth, requireAdmin };
