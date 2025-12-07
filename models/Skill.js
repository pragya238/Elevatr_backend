const mongoose = require("mongoose");

const SkillSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  level: { type: String, default: "Beginner" },
}, { timestamps: true });

module.exports = mongoose.model("Skill", SkillSchema);
