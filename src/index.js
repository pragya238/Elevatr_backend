require("dotenv").config({ path: __dirname + "/../.env" });

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// CONNECT DB
connectDB(process.env.MONGO_URI);

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://elevatr-frontend.vercel.app"   // <-- REQUIRED
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// for preflight request
app.options("*", cors());  

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

require("./routes/index")(app);

app.get("/", (req, res) => {
  res.send("Elevatr backend running");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
