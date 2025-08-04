const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/api/intern-data", (req, res) => {
  res.json({
    name: "Saurav Jha",
    referralCode: "saurav2025",
    donations: 18750,
    rewards: ["T-shirt", "Certificate", "Amazon Gift Card"]
  });
});

app.get("/api/leaderboard", (req, res) => {
  res.json([
    { name: "Aarav Mehta", donations: 30000 },
    { name: "Saurav Jha", donations: 18750 },
    { name: "Isha Roy", donations: 15500 }
  ]);
});

// const PORT = 5000;
app.listen(5000, "0.0.0.0", () => console.log("✅ Server running on port 5000"));

// app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
