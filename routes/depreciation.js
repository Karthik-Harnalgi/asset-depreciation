const express = require("express");

const router = express.Router();

const calculateDepreciation = require("../utils/depreciationCalculator");

router.post("/calculate_asset_depreciation", (req, res) => {

    const { cost, salvageValue, duration } = req.body;

    const result = calculateDepreciation(
        cost,
        salvageValue,
        duration
    );

    res.status(200).json({
        success: true,
        message: "Depreciation calculated successfully",
        data: result
    });

});

module.exports = router;