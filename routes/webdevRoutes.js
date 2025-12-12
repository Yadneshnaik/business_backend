const express = require("express");
const WebDev = require("../models/Webdev");
const router = express.Router();

// GET all web development plans
router.get("/", async (req, res) => {
  try {
    const plans = await WebDev.find();
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
});

// POST: add a new web development plan (run once to insert data)
router.post("/", async (req, res) => {
  try {
    const newPlan = new WebDev(req.body);
    await newPlan.save();
    res.json({ success: true, data: newPlan });
  } catch (error) {
    res.status(500).json({ error: "Error adding plan" });
  }
});

module.exports = router;
