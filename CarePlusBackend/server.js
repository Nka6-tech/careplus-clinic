
const express = require("express");

const app = express();
const PORT = 3000;

// Allow the server to read JSON data
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("CarePlus Clinic Backend is running successfully!");
});

// Test API route
app.get("/api/status", (req, res) => {
    res.json({
        clinic: "CarePlus Clinic",
        status: "online",
        message: "Backend is working successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`CarePlus backend running at http://localhost:${PORT}`);
});
