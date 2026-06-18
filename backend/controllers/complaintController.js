const Complaint = require("../models/Complaint");

// CREATE complaint
const createComplaint = async (req, res) => {
  console.log("POST REQUEST RECEIVED");
  console.log("BODY:", req.body);

  try {
    const { name, email, complaint } = req.body;

    const newComplaint = await Complaint.create({
      name,
      email,
      complaint,
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      data: newComplaint,
    });
  } catch (error) {
    console.log("ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET all complaints
const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find();

    res.status(200).json(complaints);
  } catch (error) {
    console.log("ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createComplaint,
  getComplaints,
};