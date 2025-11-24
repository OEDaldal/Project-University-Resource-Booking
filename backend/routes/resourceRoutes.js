/**
 * File: backend/resourceRoutes.js
 * Contains routes for managing resources in the CampusBook application.
 */

const express = require("express");
const router = express.Router();
const { db } = require("../db"); // SQLite DB connection
const { requireAuth, requireAdmin } = require("../middleware/auth");

// GET /api/resources to fetch all resources
router.get("/", (req, res) => {
  console.log("[GET /api/resources] Fetching all resources");
  const query = `
      SELECT id, title, category, tags, capacity, image_url, location, is_available, description
      FROM resources
  `;

  console.log("[SQL]", query);

  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("DB error (fetch resources):", err);
      return res.status(500).json({ error: "Failed to fetch resources" });
    }

    console.log("[SUCCESS] Resources returned: ", rows.length);

    const normalized = rows.map((r) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      description: r.description,
      location: r.location,
      capacity: r.capacity,

      // Finding the right server for images
      imageUrl: r.image_url?.startsWith("http")
      ? r.image_url
      : `http://localhost:3000${r.image_url}`,

      isAvailable: !!r.is_available,
      tags:
        typeof r.tags === "string"
          ? JSON.parse(r.tags.replace(/\\"/g, '"'))
          : Array.isArray(r.tags)
          ? r.tags
          : [],
    }));

    return res.json({ resources: normalized });
  });
});

// POST /api/resources to add a new resource
router.post("/", requireAuth, requireAdmin, (req, res) => {
  console.log("[POST /api/resources] Create resource");
  const {
    title,
    category,
    tags,
    capacity,
    imageUrl,
    location,
    description,
    isAvailable,
  } = req.body;

  const query = `
      INSERT INTO resources (title, category, tags, capacity, image_url, location, description, is_available)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  console.log("[SQL]", query);

  const params = [
    title,
    category,
    JSON.stringify(tags || []),
    capacity,
    imageUrl,
    location,
    description,
    isAvailable ? 1 : 0,
  ];

  db.run(query, params, function (err) {
    if (err) {
      console.error("DB error (create resource):", err);
      return res.status(500).json({ error: "Failed to create resource" });
    }

    console.log("[SUCCESS] Resource created with ID:", this.lastID);
    return res.status(201).json({
      id: this.lastID,
      message: "Resource created successfully",
    });
  });
});

// GET /api/resources/:id to fetch a specific resource by ID
router.get("/:id", (req, res) => {
  console.log("[GET /api/resources/:id] Fetch resource by ID");

  const resourceId = req.params.id;

  const resourceQuery = `
      SELECT id, title, category, tags, capacity, image_url, location, is_available, description
      FROM resources
      WHERE id = ?
  `;

  const unavailQuery = `SELECT * FROM unavailability WHERE resource_id = ?`;

  console.log("[SQL]", resourceQuery, unavailQuery);

  db.get(resourceQuery, [resourceId], (err, resource) => {
    if (err) {
      console.error("DB error (fetch resource):", err);
      return res.status(500).json({ error: "Failed to fetch resource" });
    }
    if (!resource) {
      return res.status(404).json({ error: "Resource not found" });
    }

    db.all(unavailQuery, [resourceId], (err2, unavailability) => {
      if (err2) {
        console.error("DB error (fetch unavailability):", err2);
        return res
          .status(500)
          .json({ error: "Failed to fetch resource unavailability" });
      }
      console.log("[SUCCESS] Resource returned:", resource);
      return res.json({
        resource,
        unavailability,
      });
    });
  });
});

// PUT /api/resources/:id to update a specific resource by ID
router.put("/:id", requireAuth, requireAdmin, (req, res) => {
  console.log("[PUT /api/resources/:id] Update resource by ID");

  const resourceId = req.params.id;

  const {
    title,
    category,
    tags,
    capacity,
    imageUrl,
    location,
    description,
    isAvailable,
  } = req.body;

  const query = `
      UPDATE resources
      SET title = ?, category = ?, tags = ?, capacity = ?, image_url = ?,
          location = ?, description = ?, is_available = ?
      WHERE id = ?
  `;

  console.log("[SQL]", query);

  const params = [
    title,
    category,
    JSON.stringify(tags || []),
    capacity,
    imageUrl,
    location,
    description,
    isAvailable ? 1 : 0,
    resourceId,
  ];

  db.run(query, params, function (err) {
    if (err) {
      console.error("DB error (update resource):", err);
      return res.status(500).json({ error: "Failed to update resource" });
    }

    console.log("[SUCCESS] Resource updated with ID:", resourceId);
    return res.json({ message: "Resource updated", changes: this.changes });
  });
});

// DELETE /api/resources/:id to delete a specific resource by ID
router.delete("/:id", requireAuth, requireAdmin, (req, res) => {
  console.log("[DELETE /api/resources/:id] Delete resource by ID");

  const resourceId = req.params.id;

  const query = `DELETE FROM resources WHERE id = ?`;

  console.log("[SQL]", query);

  db.run(query, [resourceId], function (err) {
    if (err) {
      console.error("DB error (delete resource):", err);
      return res.status(500).json({ error: "Failed to delete resource" });
    }

    console.log("[SUCCESS] Resource deleted with ID:", resourceId);
    return res.json({ message: "Resource deleted", deleted: this.changes });
  });
});

// POST /api/resources/:id/unavailability to add unavailability periods
router.post("/:id/unavailability", requireAuth, requireAdmin, (req, res) => {
  console.log(
    "[POST /api/resources/:id/unavailability] Add unavailability period"
  );

  const resourceId = req.params.id;
  const { date, start_time, end_time, reason } = req.body;

  const query = `
      INSERT INTO unavailability (resource_id, date, start_time, end_time, reason)
      VALUES (?, ?, ?, ?, ?)
  `;

  console.log("[SQL]", query);

  db.run(
    query,
    [resourceId, date, start_time || null, end_time || null, reason || ""],
    function (err) {
      if (err) {
        console.error("DB error (add unavailability):", err);
        return res.status(500).json({ error: "Failed to add unavailability" });
      }

      console.log("[SUCCESS] Unavailability added with ID:", this.lastID);

      return res.status(201).json({
        message: "Unavailability added",
        id: this.lastID,
      });
    }
  );
});

// DELETE /api/resources/:id/unavailability/:unavailId to delete unavailability period
router.delete(
  "/:id/unavailability/:unavailId",
  requireAuth,
  requireAdmin,
  (req, res) => {
    console.log(
      "[DELETE /api/resources/:id/unavailability/:unavailId] Delete unavailability period"
    );

    const unavailId = req.params.unavailId;
    const query = `DELETE FROM unavailability WHERE id = ?`;

    console.log("[SQL]", query);

    db.run(query, [unavailId], function (err) {
      if (err) {
        console.error("DB error (delete unavailability):", err);
        return res
          .status(500)
          .json({ error: "Failed to delete unavailability" });
      }

      console.log("[SUCCESS] Unavailability deleted with ID:", unavailId);
      return res.json({
        message: "Unavailability removed",
        removed: this.changes,
      });
    });
  }
);

module.exports = router;
