const express = require("express");
const dotenv = require("dotenv");
const { searchCourses } = require("./ai_search");

dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Search route
app.post("/search", async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: "Missing search query in request body" });
  }

  try {
    const results = await searchCourses(query);
    res.json({ results });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
