const express = require("express");
const About = require("../models/About");
const router = express.Router();

// GET about content
router.get("/", async (req, res) => {
  const about = await About.findOne();
  res.json(about);
});

// POST to seed data (run once)
router.post("/seed", async (req, res) => {
  try {
    await About.deleteMany();

    const aboutData = await About.create({
      title: "About Our Company",
        paragraph1:
            "We are a leading IT solutions company committed to helping businesses grow through innovative and reliable technology services. Our expertise includes web development, mobile app development, software development, UI/UX design, digital marketing, and IT consulting.",
        paragraph2:
            "With a highly skilled team and a strong focus on digital transformation, we create powerful, user-friendly, and scalable solutions that meet modern business needs. We work closely with clients to deliver customized IT services that improve efficiency, enhance online presence, and drive long-term business success.",
    });

    res.json({ message: "About section seeded!", data: aboutData });
  } catch (error) {
    res.status(500).json({ message: "Error seeding data", error });
  }
});

module.exports = router;
