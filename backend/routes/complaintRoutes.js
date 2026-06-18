const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getComplaints,
  deleteComplaint,
} = require("../controllers/complaintController");

// POST → add complaint
router.post("/add", createComplaint);

// GET → fetch all complaints
router.get("/", getComplaints);

module.exports = router;