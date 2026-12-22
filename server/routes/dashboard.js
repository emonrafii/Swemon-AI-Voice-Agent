const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const Account = require("../model/account");
const CallLog = require("../model/callLogs");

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
router.get("/accounts", auth, async (req, res) => {
    try {
        const accounts = await Account.aggregate([
            {
                $lookup: {
                    from: "transactions",
                    localField: "_id",
                    foreignField: "account",
                    as: "transactions"
                }
            },
            {
                $sort: {
                    createdAt: -1
                }
            }
        ]);
        res.json(accounts);
    } catch (err) {
        res.status(500).json({message: "Error fetching accounts",error: err.message});
    }
});
router.get("/callLogs", auth, async (req,res)=>{
    try{
        const logs = await CallLog.find()
            .populate("account")
            .sort({
                createdAt:-1
            });
        res.json(logs);
    }catch(err){
        res.status(500).json({ message:"Error fetching call logs", error:err.message});
    }
});
module.exports = router;