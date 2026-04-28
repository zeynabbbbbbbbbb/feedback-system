const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

// POST /api/feedback — submit new feedback
router.post("/feedback", async (req, res) => {
  try {
    const { studentName, subject, rating, comments } = req.body;
    const feedback = new Feedback({ studentName, subject, rating, comments });
    const saved = await feedback.save();
    res.status(201).json({ message: "Feedback submitted successfully!", data: saved });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/feedbacks — get all feedbacks
router.get("/feedbacks", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/feedbacks/:subject — get feedbacks by subject + average rating
router.get("/feedbacks/:subject", async (req, res) => {
  try {
    const subject = req.params.subject;
    const feedbacks = await Feedback.find({
      subject: { $regex: new RegExp(subject, "i") },
    });

    if (feedbacks.length === 0) {
      return res.status(404).json({ message: "No feedback found for this subject" });
    }

    const avgRating =
      feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length;

    res.status(200).json({
      subject,
      averageRating: avgRating.toFixed(1),
      count: feedbacks.length,
      feedbacks,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
