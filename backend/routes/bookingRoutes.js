const express = require("express");
const router = express.Router();
const { db } = require("../db");
const { requireAuth, requireAdmin } = require("../middleware/auth");

// GET /api/bookings - List bookings (user sees own, admin sees all)
router.get("/", requireAuth, (req, res) => {
  console.log("[GET /api/bookings] Fetching bookings");

  const userId = req.user.id;
  const isAdmin = req.user.role === "admin";

  let query;
  let params;

  if (isAdmin) {
    query = `
      SELECT b.*, u.username, u.first_name, u.last_name, r.title as resource_title
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN resources r ON b.resource_id = r.id
      ORDER BY b.created_at DESC
    `;
    params = [];
  } else {
    query = `
      SELECT b.*, r.title as resource_title
      FROM bookings b
      JOIN resources r ON b.resource_id = r.id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC
    `;
    params = [userId];
  }

  console.log("[SQL]", query);

  db.all(query, params, (err, rows) => {
    if (err) {
      console.error("DB error (fetch bookings):", err);
      return res.status(500).json({ error: "Failed to fetch bookings" });
    }

    console.log("[SUCCESS] Bookings returned:", rows.length);
    return res.json({ bookings: rows });
  });
});

// POST /api/bookings - Create booking with conflict validation
router.post("/", requireAuth, (req, res) => {
  console.log("[POST /api/bookings] Create booking");

  const { resource_id, date, time, purpose } = req.body;
  const userId = req.user.id;

  if (!resource_id || !date || !time) {
    return res.status(400).json({ error: "missing_fields" });
  }

  // Check for booking conflicts (same resource, date, time, and not rejected)
  const conflictQuery = `
    SELECT id FROM bookings
    WHERE resource_id = ? AND date = ? AND time = ? AND status != 'rejected'
  `;

  console.log("[SQL] Checking conflicts:", conflictQuery);

  db.get(conflictQuery, [resource_id, date, time], (err, conflict) => {
    if (err) {
      console.error("DB error (conflict check):", err);
      return res.status(500).json({ error: "db_error" });
    }

    if (conflict) {
      return res.status(409).json({ error: "booking_conflict" });
    }

    // Check if resource is unavailable for this date/time
    const unavailQuery = `
      SELECT id FROM unavailability
      WHERE resource_id = ? AND date = ?
      AND (start_time IS NULL OR start_time <= ?)
      AND (end_time IS NULL OR end_time >= ?)
    `;

    console.log("[SQL] Checking unavailability:", unavailQuery);

    db.get(unavailQuery, [resource_id, date, time, time], (err2, unavail) => {
      if (err2) {
        console.error("DB error (unavailability check):", err2);
        return res.status(500).json({ error: "db_error" });
      }

      if (unavail) {
        return res.status(409).json({ error: "resource_unavailable" });
      }

      // Insert the booking
      const insertQuery = `
        INSERT INTO bookings (user_id, resource_id, date, time, purpose, status)
        VALUES (?, ?, ?, ?, ?, 'pending')
      `;

      console.log("[SQL] Insert booking:", insertQuery);

      db.run(
        insertQuery,
        [userId, resource_id, date, time, purpose || ""],
        function (insertErr) {
          if (insertErr) {
            console.error("DB error (insert booking):", insertErr);
            return res.status(500).json({ error: "db_insert_error" });
          }

          console.log("[SUCCESS] Booking created with ID:", this.lastID);
          return res.status(201).json({
            id: this.lastID,
            message: "Booking created successfully"
          });
        }
      );
    });
  });
});

// PUT /api/bookings/:id - Update booking (owner only)
router.put("/:id", requireAuth, (req, res) => {
  console.log("[PUT /api/bookings/:id] Update booking");

  const bookingId = req.params.id;
  const userId = req.user.id;
  const { date, time, purpose } = req.body;

  // Verify user owns the booking
  const ownerQuery = `SELECT user_id, resource_id FROM bookings WHERE id = ?`;

  console.log("[SQL] Check ownership:", ownerQuery);

  db.get(ownerQuery, [bookingId], (err, booking) => {
    if (err) {
      console.error("DB error (ownership check):", err);
      return res.status(500).json({ error: "db_error" });
    }

    if (!booking) {
      return res.status(404).json({ error: "booking_not_found" });
    }

    if (booking.user_id !== userId) {
      return res.status(403).json({ error: "forbidden" });
    }

    // If date or time changed, check for conflicts
    if (date && time) {
      const conflictQuery = `
        SELECT id FROM bookings
        WHERE resource_id = ? AND date = ? AND time = ? AND status != 'rejected' AND id != ?
      `;

      console.log("[SQL] Check conflicts:", conflictQuery);

      db.get(
        conflictQuery,
        [booking.resource_id, date, time, bookingId],
        (err2, conflict) => {
          if (err2) {
            console.error("DB error (conflict check):", err2);
            return res.status(500).json({ error: "db_error" });
          }

          if (conflict) {
            return res.status(409).json({ error: "booking_conflict" });
          }

          updateBooking();
        }
      );
    } else {
      updateBooking();
    }

    function updateBooking() {
      const updateQuery = `
        UPDATE bookings
        SET date = COALESCE(?, date),
            time = COALESCE(?, time),
            purpose = COALESCE(?, purpose)
        WHERE id = ?
      `;

      console.log("[SQL] Update booking:", updateQuery);

      db.run(
        updateQuery,
        [date, time, purpose, bookingId],
        function (updateErr) {
          if (updateErr) {
            console.error("DB error (update booking):", updateErr);
            return res.status(500).json({ error: "db_update_error" });
          }

          console.log("[SUCCESS] Booking updated with ID:", bookingId);
          return res.json({
            message: "Booking updated successfully",
            changes: this.changes
          });
        }
      );
    }
  });
});

// DELETE /api/bookings/:id - Cancel booking (owner or admin)
router.delete("/:id", requireAuth, (req, res) => {
  console.log("[DELETE /api/bookings/:id] Cancel booking");

  const bookingId = req.params.id;
  const userId = req.user.id;
  const isAdmin = req.user.role === "admin";

  // Check if user owns booking or is admin
  const ownerQuery = `SELECT user_id FROM bookings WHERE id = ?`;

  console.log("[SQL] Check ownership:", ownerQuery);

  db.get(ownerQuery, [bookingId], (err, booking) => {
    if (err) {
      console.error("DB error (ownership check):", err);
      return res.status(500).json({ error: "db_error" });
    }

    if (!booking) {
      return res.status(404).json({ error: "booking_not_found" });
    }

    if (booking.user_id !== userId && !isAdmin) {
      return res.status(403).json({ error: "forbidden" });
    }

    const deleteQuery = `DELETE FROM bookings WHERE id = ?`;

    console.log("[SQL] Delete booking:", deleteQuery);

    db.run(deleteQuery, [bookingId], function (deleteErr) {
      if (deleteErr) {
        console.error("DB error (delete booking):", deleteErr);
        return res.status(500).json({ error: "db_delete_error" });
      }

      console.log("[SUCCESS] Booking deleted with ID:", bookingId);
      return res.json({
        message: "Booking cancelled successfully",
        deleted: this.changes
      });
    });
  });
});

// PATCH /api/bookings/:id/approve - Approve booking (admin only)
router.patch("/:id/approve", requireAuth, requireAdmin, (req, res) => {
  console.log("[PATCH /api/bookings/:id/approve] Approve booking");

  const bookingId = req.params.id;

  const updateQuery = `UPDATE bookings SET status = 'approved' WHERE id = ?`;

  console.log("[SQL] Approve booking:", updateQuery);

  db.run(updateQuery, [bookingId], function (err) {
    if (err) {
      console.error("DB error (approve booking):", err);
      return res.status(500).json({ error: "db_error" });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: "booking_not_found" });
    }

    console.log("[SUCCESS] Booking approved with ID:", bookingId);
    return res.json({ message: "Booking approved successfully" });
  });
});

// PATCH /api/bookings/:id/reject - Reject booking (admin only)
router.patch("/:id/reject", requireAuth, requireAdmin, (req, res) => {
  console.log("[PATCH /api/bookings/:id/reject] Reject booking");

  const bookingId = req.params.id;

  const updateQuery = `UPDATE bookings SET status = 'rejected' WHERE id = ?`;

  console.log("[SQL] Reject booking:", updateQuery);

  db.run(updateQuery, [bookingId], function (err) {
    if (err) {
      console.error("DB error (reject booking):", err);
      return res.status(500).json({ error: "db_error" });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: "booking_not_found" });
    }

    console.log("[SUCCESS] Booking rejected with ID:", bookingId);
    return res.json({ message: "Booking rejected successfully" });
  });
});

module.exports = router;
