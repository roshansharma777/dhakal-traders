

import express from "express";
import sqlite3 from "sqlite3";
import dotenv from "dotenv";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// SQLite3 setup (for local dev, D1 in prod)
const db = new sqlite3.Database("./dhakaltraders.db", (err) => {
  if (err) {
    console.error("Failed to connect to SQLite DB:", err);
  } else {
    console.log("SQLite DB connected");
    db.run(`CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL CHECK (subject IN ('timur', 'herbs', 'daily', 'wholesale', 'inquiry')),
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

// --- Contact API ---
app.post("/api/contact", (req, res) => {
  const { name, phone, subject, message } = req.body;
  if (!name || !subject || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  if (!['timur', 'herbs', 'daily', 'wholesale', 'inquiry'].includes(subject)) {
    return res.status(400).json({ error: "Invalid subject" });
  }
  db.run(
    `INSERT INTO contacts (name, phone, subject, message) VALUES (?, ?, ?, ?)`,
    [name, phone, subject, message],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Failed to save contact" });
      }
      res.json({ success: true, id: this.lastID });
    }
  );
});

// --- Products API (static for now) ---
app.get("/api/products", (req, res) => {
  res.json([
    { emoji: "🫚", name: "टिमुर", en: "Timur" },
    { emoji: "🌿", name: "जडीबुटी", en: "Medicinal Herbs" },
    { emoji: "🌾", name: "चामल / दाल", en: "Rice / Lentils" },
    { emoji: "🫙", name: "पिठो", en: "Flour" },
    { emoji: "🥫", name: "तोरी तेल", en: "Mustard Oil" },
    { emoji: "🌻", name: "सनफ्लावर तेल", en: "Sunflower Oil" }
  ]);
});

// --- Services API (static for now) ---
app.get("/api/services", (req, res) => {
  res.json([
    {
      icon: "🌿",
      title: "जडीबुटी संकलन र बजारीकरण",
      en: "Herb Collection & Marketing",
      desc: "वन तथा कृषिजन्य जडीबुटीको संकलन, संरक्षण, प्रशोधन र राष्ट्रिय–अन्तर्राष्ट्रिय बजारमा विस्तार।"
    },
    {
      icon: "🫚",
      title: "टिमुर खरिद बिक्री",
      en: "Timur Trading",
      desc: "टिमुर (Zanthoxylum armatum) को व्यवस्थित खरिद, बिक्री र ढुवानी — प्रति लट १०–१५ टन।"
    },
    {
      icon: "👨‍🌾",
      title: "किसान सहयोग",
      en: "Farmer Support",
      desc: "..."
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
