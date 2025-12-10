const express = require("express");
const Service = require("../models/Service");
const router = express.Router();

// GET all services
router.get("/", async (req, res) => {
  const services = await Service.find();
  res.json(services);
});



// SEED Default Services
router.post("/seed", async (req, res) => {
  try {
    await Service.deleteMany(); // clear old records

    const services = [
      {
        title: "Web Development",
        description:
          "We create responsive and engaging websites tailored to your business needs.",
      },
      {
        title: "App Development",
        description:
          "Our team builds mobile applications that are user-friendly and feature-rich.",
      },
      {
        title: "IT Consultancy",
        description:
          "We offer expert advice to help you solve complex IT challenges.",
      },
      {
        title: "Digital Marketing",
        description:
          "We provide data-driven digital marketing solutions to boost your online presence.",
      },
    ];

    await Service.insertMany(services);

    res.json({ message: "Service data seeded successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Seeding failed", details: err });
  }
});

module.exports = router;
