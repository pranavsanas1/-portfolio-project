const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const Message = require("../models/Message");

// GET /api/projects — return all projects, sorted by "order"
router.get("/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Could not load projects." });
  }
});

// POST /api/contact — save a contact form submission
router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are all required." });
    }

    const saved = await Message.create({ name, email, message });
    res.status(201).json({ success: true, id: saved._id });
  } catch (err) {
    res.status(500).json({ error: "Could not save your message. Please try again." });
  }
});

module.exports = router;
