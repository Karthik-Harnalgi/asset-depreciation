const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config();

const depreciationRoutes = require("./routes/depreciation");

const app = express();

app.use(express.json());

app.use(morgan("dev"));

app.use("/", depreciationRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});