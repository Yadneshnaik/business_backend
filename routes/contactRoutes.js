const express = require("express");
const Contact = require("../models/Contact");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    await Contact.create({ name, email, message });

    res.json({ message: "Message Sent Successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error sending message", error });
  }
});

module.exports = router;
