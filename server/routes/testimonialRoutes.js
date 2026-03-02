const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createTestimonial,
  getTestimonials,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonialController");

// Public
router.get("/", getTestimonials);

// Admin
router.post("/", protect, createTestimonial);
router.put("/:id", protect, updateTestimonial);
router.delete("/:id", protect, deleteTestimonial);

module.exports = router;