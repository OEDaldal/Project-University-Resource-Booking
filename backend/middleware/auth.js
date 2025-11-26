// middleware/auth.js
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const TOKEN_COOKIE_NAME = "campusbook_token";

// helper that reads + verifies the JWT from cookies.
// Avoids duplicate jwt.verify() logic everywhere.
// Returns decoded payload (user info) if valid, null otherwise
function decodeToken(req) {
  const token = req.cookies[TOKEN_COOKIE_NAME];
  if (!token) return null;

  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null; // invalid or expired token
  }
}

// Updated with decodeToken()
// Middleware for routes that require any logged-in user.
// Attaches a normalized req.user object

function requireAuth(req, res, next) {
  const payload = decodeToken(req);

  if (!payload) {
    return res.status(401).json({ error: "unauthorized" });
  }

  // Attach minimal safe user object for downstream routes
  req.user = {
    id: payload.id,
    username: payload.username,
    role: payload.role,
  };

  next();
}

// Update:
// Previous version assumed requireAuth ran BEFORE requireAdmin.
// If someone used requireAdmin alone, req.user would be undefined,
// and admin checking would always fail(403)
// Fix >> requireAdmin now ALSO decodes the token itself if req.user is missing
// This guarantees admin check works in all cases

function requireAdmin(req, res, next) {
  // Reuse req.user if already set by requireAuth
  const user = req.user || decodeToken(req);

  if (!user) {
    return res.status(401).json({ error: "unauthorized" });
  }

  if (user.role !== "admin") {
    return res.status(403).json({ error: "forbidden" });
  }

  req.user = user;
  next();
}

// Helper that allows any route to retrieve the logged-in user easily.
function getCurrentUser(req) {
  return req.user || decodeToken(req);
}

module.exports = {
  requireAuth,
  requireAdmin,
  getCurrentUser,
};
