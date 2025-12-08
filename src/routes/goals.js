const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Goal = require("../models/Goal");

// GET all goals (with filtering + sorting)
router.get("/", auth, async (req, res) => {
  const { sort, progress } = req.query;

  let query = { user: req.user.id };

  // FILTER: match progress value
  if (progress) {
    query.progress = Number(progress);
  }

  let goalsQuery = Goal.find(query);

  // SORT LOGIC
  switch (sort) {
    case "oldest":
      goalsQuery = goalsQuery.sort({ createdAt: 1 });
      break;
    case "high-progress":
      goalsQuery = goalsQuery.sort({ progress: -1 });
      break;
    case "low-progress":
      goalsQuery = goalsQuery.sort({ progress: 1 });
      break;
    default:
      goalsQuery = goalsQuery.sort({ createdAt: -1 }); // latest
  }

  const goals = await goalsQuery;
  res.json(goals);
});

// ADD new goal
router.post("/", auth, async (req, res) => {
  const goal = await Goal.create({
    user: req.user.id,
    text: req.body.text,
    progress: 0,
  });

  res.json(goal);
});

// UPDATE goal progress
router.put("/:id", auth, async (req, res) => {
  const updated = await Goal.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { progress: req.body.progress },
    { new: true }
  );

  res.json(updated);
});

// DELETE a goal
router.delete("/:id", auth, async (req, res) => {
  await Goal.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });

  res.json({ success: true });
});

module.exports = router;
