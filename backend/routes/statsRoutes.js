const express = require("express");
const router = express.Router();
const { db } = require("../db");
const { requireAuth, requireAdmin } = require("../middleware/auth");

// GET /api/stats/summary - Get dashboard summary stats (admin only)
router.get("/summary", requireAuth, requireAdmin, (req, res) => {
  console.log("[GET /api/stats/summary] Fetching summary stats");

  // Gets total counts for users, resources, and bookings by status
  // Returns a single row with all counts
  const query = `
    SELECT
      (SELECT COUNT(*) FROM users WHERE role IN ('student', 'faculty')) as total_users,
      (SELECT COUNT(*) FROM resources) as total_resources,
      (SELECT COUNT(*) FROM bookings b 
        WHERE EXISTS(SELECT 1 FROM resources r WHERE r.id = b.resource_id)
        ) as total_bookings,
      (SELECT COUNT(*) FROM bookings b 
        WHERE status = 'pending'
        AND EXISTS(SELECT 1 FROM resources r WHERE r.id = b.resource_id)
        ) as pending_bookings,
      (SELECT COUNT(*) FROM bookings b 
        WHERE status = 'approved'
        AND EXISTS(SELECT 1 FROM resources r WHERE r.id = b.resource_id)
        ) as approved_bookings,
      (SELECT COUNT(*) FROM bookings b
        WHERE status = 'rejected'
        AND EXISTS(SELECT 1 FROM resources r WHERE r.id = b.resource_id)
        ) as rejected_bookings
  `;

  console.log("[SQL]", query);

  db.get(query, [], (err, row) => {
    if (err) {
      console.error("DB error (stats summary):", err);
      return res.status(500).json({ error: "Failed to fetch summary stats" });
    }

    console.log("[SUCCESS] Summary stats returned");

    // Return the counts as JSON
    // To be interpreted by frontend dashboard
    return res.json({
      total_users: row.total_users,
      total_resources: row.total_resources,
      total_bookings: row.total_bookings,
      pending_bookings: row.pending_bookings,
      approved_bookings: row.approved_bookings,
      rejected_bookings: row.rejected_bookings,
    });
  });
});

// GET /api/stats/bookings-by-resource - Get booking counts grouped by resource (admin only)
router.get("/bookings-by-resource", requireAuth, requireAdmin, (req, res) => {
  console.log(
    "[GET /api/stats/bookings-by-resource] Fetching bookings by resource"
  );

  // Gets count of bookings grouped by resource
  // Returns list of resources with their booking counts
  const query = `
    SELECT
      r.id as resource_id,
      r.title as resource_title,
      COUNT(b.id) as booking_count
    FROM resources r
    LEFT JOIN bookings b ON r.id = b.resource_id AND b.status = 'approved'
    GROUP BY r.id, r.title
    ORDER BY booking_count DESC
  `;

  console.log("[SQL]", query);

  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("DB error (bookings by resource):", err);
      return res
        .status(500)
        .json({ error: "Failed to fetch bookings by resource" });
    }

    console.log("[SUCCESS] Bookings by resource returned:", rows.length);

    // Return the list as JSON
    // To be interpreted by frontend dashboard
    return res.json({ resources: rows });
  });
});

module.exports = router;
