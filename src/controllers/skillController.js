const Skill = require("../../models/Skill");

// GET all skills
exports.getSkills = async (req, res) => {
  const skills = await Skill.find({ userId: req.userId });
  res.json(skills);
};

// ADD Skill
exports.addSkill = async (req, res) => {
  const { name, level } = req.body;
  const skill = await Skill.create({
    userId: req.userId,
    name,
    level
  });
  res.json(skill);
};

// UPDATE
exports.updateSkill = async (req, res) => {
  await Skill.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body
  );
  res.json({ msg: "Updated" });
};

// DELETE
exports.deleteSkill = async (req, res) => {
  await Skill.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId
  });
  res.json({ msg: "Deleted" });
};
