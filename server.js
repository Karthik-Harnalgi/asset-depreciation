require("dotenv").config();

const express = require("express");
const morgan = require("morgan");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// Test Route
app.get("/", (req, res) => {
    res.send("Asset Depreciation API is Running");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});