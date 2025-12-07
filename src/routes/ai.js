const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const router = express.Router();

console.log("🔑 GEMINI KEY EXISTS:", !!process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
router.post("/generate", async (req, res) => {
  try {
    const { message } = req.body;

    console.log("⚡ Request sent to Gemini:", message);

    const model = genAI.getGenerativeModel({
      model: "gemini-pro",
    });

    const result = await model.generateContent(message);

    console.log("🔥 Gemini response:", result);

    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    console.error("❌ Gemini API Error (full):", err);
    res.status(500).json({ error: err.message || "Gemini request failed" });
  }
});

router.post("/recommend", async (req, res) => {
  try {
    const { skills } = req.body;

    if (!skills || skills.length === 0) {
      return res.status(400).json({ error: "No skills provided" });
    }

    console.log("📌 User Skills:", skills);

    const model = genAI.getGenerativeModel({
      model: "gemini-pro",
    });

    const prompt = `
      Suggest 5 job recommendations for someone skilled in:
      ${skills.join(", ")}.
      Keep recommendations short, realistic, and beginner-friendly.
    `;

    const result = await model.generateContent(prompt);

    const reply = result.response.text();

    console.log("✨ AI Recommendations Response:", reply);

    res.json({ recommendations: reply });
  } catch (err) {
    console.error("❌ AI Recommendation Error:", err);
    res.status(500).json({ error: "Failed to load AI recommendations" });
  }
});

module.exports = router;
