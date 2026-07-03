const express = require("express");
const router = express.Router();

const analyzePassword = require("../utils/analyzer");

router.post("/analyze", (req, res) => {
    const { password } = req.body;

    if (!password) {
        return res.status(400).json({
            error: "Password is required."
        });
    }

    const result = analyzePassword(password);

    res.json(result);
});

module.exports = router;