const express = require("express");
const router = express.Router();
const { askAIInsights } = require("../controllers/adminAI.controller");

// Admin-only (protect with auth middleware if exists)
router.post("/ask", askAIInsights);

module.exports = router;
