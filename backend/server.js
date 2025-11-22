// Entry point of the backend. Sets up Express, middleware, and routes.

// Load environment variables from .env file.
// MUST be done before using process.env elsewhere.
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { initializeDatabase } = require("./db");
const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const statsRoutes = require("./routes/statsRoutes");
const path = require("path");

const app = express();

// Read values from environment with fallbacks.
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

initializeDatabase();

// CORS middleware:
// - origin: which frontend is allowed to talk to this backend
// - credentials: true => allow cookies to be sent
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

// Parse JSON request bodies.
app.use(express.json());

// Parse cookies attached to the client request.
app.use(cookieParser());

// Check route to test if backend is running.
app.get("/", (req, res) => {
  res.json({ message: "CampusBook API" });
});

// Mount all auth-related routes under /api/auth
app.use("/api/auth", authRoutes);

// Mount all resource-related routes under /api/resources
app.use("/api/resources", resourceRoutes);

// Mount all booking-related routes under /api/bookings
app.use("/api/bookings", bookingRoutes);

// Mount all stats-related routes under /api/stats
app.use("/api/stats", statsRoutes);

// Serve resource images statically
app.use("/resource-images", express.static(path.join(__dirname, "../frontend/src/assets/ResourceImages")));

// Basic global error handler.
app.use((err, req, res, next) => {
  console.error("[SERVER ERROR]", err);
  res.status(500).json({ error: "internal_server_error" });
});

// Start HTTP server.
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
