const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const Knowledge = require("../model/knowledge");

function auth(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });
    }
}
router.get("/", auth, async (req, res) => {
    try {
        const data = await Knowledge.find()
            .sort({ createdAt: -1 });
        res.json(data);
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch knowledge"
        });
    }
});
router.post("/", auth, async (req, res) => {
    try {
        const { question, answer } = req.body;

        if (!question || !answer) {
            return res.status(400).json({
                success: false,
                message: "Question and Answer required"
            });
        }
        const knowledge = await Knowledge.create({
            question,
            answer
        });
        res.json({
            success: true,
            knowledge
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to add knowledge"
        });
    }
});
router.delete("/:id", auth, async (req, res) => {
    try {
        await Knowledge.findByIdAndDelete(req.params.id);
        res.json({
            success: true,
            message: "Deleted"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Delete failed"
        });
    }
});
module.exports = router;