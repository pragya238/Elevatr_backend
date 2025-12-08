const express = require("express");
const auth = require("../middleware/auth");
const Skill = require("../models/Skill");

const router = express.Router();

// GET SKILLS with filtering + sorting
router.get("/", auth, async (req, res) => {
  const { level, sort } = req.query;

  let query = { user: req.user.id };

  // Filter by skill level
  if (level && level !== "all") {
    query.level = level;
  }

  let skillsQuery = Skill.find(query);

  // Sorting options
  switch (sort) {
    case "a-z":
      skillsQuery = skillsQuery.sort({ name: 1 });
      break;
    case "z-a":
      skillsQuery = skillsQuery.sort({ name: -1 });
      break;
    case "oldest":
      skillsQuery = skillsQuery.sort({ createdAt: 1 });
      break;
    default:
      skillsQuery = skillsQuery.sort({ createdAt: -1 }); // latest first
  }

  const skills = await skillsQuery;
  res.json(skills);
});

// ADD Skill
router.post("/", auth, async (req, res) => {
  const skill = await Skill.create({
    user: req.user.id,
    name: req.body.name,
    level: req.body.level,
  });

  res.json(skill);
});

// UPDATE skill
router.put("/:id", auth, async (req, res) => {
  const updated = await Skill.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { level: req.body.level },
    { new: true }
  );

  res.json(updated);
});

// DELETE SKILL
router.delete("/:id", auth, async (req, res) => {
  await Skill.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ success: true });
});

module.exports = router;
