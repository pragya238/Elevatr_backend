const authRoutes = require("./auth");
const skillRoutes = require("./skills");
const aiRoutes = require("./ai");

module.exports = (app) => {
  app.use("/api/auth", authRoutes);
  app.use("/api/skills", skillRoutes);
  app.use("/api/ai", aiRoutes);
  app.use("/api/goals", require("./goals"));

};
