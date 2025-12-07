import axios from "axios";

export const getAIRecommendations = async (req, res) => {
  try {
    const { skills } = req.body;

    if (!skills || skills.length === 0) {
      return res.status(400).json({ error: "No skills provided" });
    }

    const API_KEY = process.env.GEMINI_API_KEY;

    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

    const payload = {
      contents: [
        {
          parts: [
            {
              text: `Suggest 5 job recommendations for someone skilled in: ${skills.join(
                ", "
              )}. Give short bullet points.`
            }
          ]
        }
      ]
    };

    const response = await axios.post(url, payload);

    const output =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No recommendations generated.";

    res.json({ recommendations: output });
  } catch (err) {
    console.error("AI Recommendations Error:", err.response?.data || err);
    res.status(500).json({ error: "Failed to load AI recommendations" });
  }
};
