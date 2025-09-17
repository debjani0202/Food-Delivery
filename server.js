// server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 5000;

// ✅ Replace with your Yelp API Key
const YELP_API_KEY = "YOUR_YELP_API_KEY";

app.use(cors());

// Endpoint to fetch restaurants
app.get("/api/restaurants", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.yelp.com/v3/businesses/search?location=Kolkata&term=restaurants&limit=10",
      {
        headers: {
          Authorization: `Bearer ${YELP_API_KEY}`,
        },
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching Yelp data:", error);
    res.status(500).json({ error: "Failed to fetch restaurants" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
