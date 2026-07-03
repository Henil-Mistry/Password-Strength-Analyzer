const express = require("express");
const cors = require("cors");
const path = require("path");

const analyzeRoute = require("./routes/analyze");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// API Route
app.use("/api", analyzeRoute);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});