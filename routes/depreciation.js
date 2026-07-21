const express = require("express");

const router = express.Router();

const calculateDepreciation = require("../utils/depreciationCalculator");

router.post("/calculate_asset_depreciation", (req, res) => {

    const { cost, salvageValue, duration } = req.body;

    // Required fields
    if (
        cost === undefined ||
        salvageValue === undefined ||
        duration === undefined
    ) {
        return res.status(400).json({
            success: false,
            message: "cost, salvageValue and duration are required."
        });
    }

    // Data type validation
    if (
        typeof cost !== "number" ||
        typeof salvageValue !== "number" ||
        typeof duration !== "number"
    ) {
        return res.status(400).json({
            success: false,
            message: "All inputs must be numbers."
        });
    }

    // Cost validation
    if (cost <= 0) {
        return res.status(400).json({
            success: false,
            message: "Cost must be greater than zero."
        });
    }

    // Salvage validation
    if (salvageValue < 0) {
        return res.status(400).json({
            success: false,
            message: "Salvage value cannot be negative."
        });
    }

    if (salvageValue > cost) {
        return res.status(400).json({
            success: false,
            message: "Salvage value cannot be greater than cost."
        });
    }

    // Duration validation
    if (duration <= 0) {
        return res.status(400).json({
            success: false,
            message: "Duration must be greater than zero."
        });
    }

    const result = calculateDepreciation(
        cost,
        salvageValue,
        duration
    );

    return res.status(200).json({
        success: true,
        message: "Depreciation calculated successfully",
        data: result
    });

});

module.exports = router;