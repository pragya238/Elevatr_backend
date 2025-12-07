const express = require("express");
const auth = require("../middleware/auth");
const {
  getSkills,
  addSkill,
  updateSkill,
  deleteSkill
} = require("../controllers/skillController");

const router = express.Router();

router.get("/", auth, getSkills);
router.post("/", auth, addSkill);
router.put("/:id", auth, updateSkill);
router.delete("/:id", auth, deleteSkill);

module.exports = router;
