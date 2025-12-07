const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Goal = require("../models/Goal");

// GET all goals of logged-in user
router.get("/", auth, async (req, res) => {
  const goals = await Goal.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(goals);
});

// ADD a new goal
router.post("/", auth, async (req, res) => {
  const goal = await Goal.create({
    user: req.user.id,
    text: req.body.text,
    progress: 0,
  });

  res.json(goal);
});

// UPDATE progress
router.put("/:id", auth, async (req, res) => {
  const updated = await Goal.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { progress: req.body.progress },
    { new: true }
  );

  res.json(updated);
});

// DELETE goal
router.delete("/:id", auth, async (req, res) => {
  await Goal.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ success: true });
});

module.exports = router;
