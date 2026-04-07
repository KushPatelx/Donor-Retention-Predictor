const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory database just for testing the UI
let donorsDb = [];

// Route 1: Handle Survey Submission & Talk to AI
app.post("/api/submit-survey", async (req, res) => {
  try {
    const donorData = req.body;

    // 1. Call your Python Flask API
    // Make sure your api.py is running on port 5000!
    const aiResponse = await axios.post("http://127.0.0.1:5000/predict", {
      // Core Variables
      donor_type: donorData.donor_type,
      city: donorData.city,
      frequency: donorData.frequency,
      donation_reason: donorData.donation_reason,
      total_amount_donated: donorData.total_amount_donated,

      // Individual Variables (Fallback to null if not provided)
      age: donorData.age || null,
      gender: donorData.gender || null,
      income_range: donorData.income_range || null,
      profession: donorData.profession || null,
      education: donorData.education || null,
      requested_80g:
        donorData.requested_80g !== undefined ? donorData.requested_80g : null,

      // Organization Variables (Fallback to null if not provided)
      org_sector: donorData.org_sector || null,
      years_in_operation: donorData.years_in_operation || null,
      is_csr_budget:
        donorData.is_csr_budget !== undefined ? donorData.is_csr_budget : null,
    });

    // 2. Combine frontend data with AI prediction
    const completeRecord = {
      ...donorData,
      prediction: aiResponse.data.will_donate_again,
      ai_message: aiResponse.data.message, // Storing the dynamic message from Flask
      timestamp: new Date().toISOString(),
    };

    // 3. Save to our temporary testing DB
    donorsDb.push(completeRecord);

    // 4. Send success back to React
    res.status(200).json({
      success: true,
      message: "Data logged and AI prediction complete!",
      prediction_result: aiResponse.data.will_donate_again,
      ai_insight: aiResponse.data.message,
    });
  } catch (error) {
    console.error("AI Communication Error:", error.message);
    res
      .status(500)
      .json({ success: false, message: "AI Engine not reachable." });
  }
});

// Route 2: Get all records for the Admin Dashboard
app.get("/api/admin/donors", (req, res) => {
  res.status(200).json(donorsDb);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend Bridge running on http://localhost:${PORT}`);
});
