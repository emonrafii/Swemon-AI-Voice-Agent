const express = require("express");
const twilio = require("twilio");
const router = express.Router();
const Account = require("../model/account");
const { makeCall } = require("../services/twilio");
const { setSession } = require("../services/callSession");

router.post("/voice", async (req, res) => {
    try {
        const callerNumber = req.body.To || req.body.From;
        const normalizedNumber = callerNumber
            .trim()
            .replace(/\s+/g, "")
            .startsWith("+")
            ? callerNumber.trim().replace(/\s+/g, "") : "+" + callerNumber.trim().replace(/\s+/g, "");
        console.log("User Number:", normalizedNumber);
        const account = await Account.findOne({
            number: normalizedNumber
        });
        if (!account) {
            console.log("Your number is not registered");
            const twiml = new twilio.twiml.VoiceResponse();
            twiml.say(
                { voice: "alice" }, "Sorry, your number is not registered."
            );
            twiml.hangup();
            res.type("text/xml");
            return res.send(twiml.toString());
        }
        console.log("Registered:", account.name);
        setSession(
            req.body.CallSid,
            account._id.toString()
        );
        const twiml = new twilio.twiml.VoiceResponse();
        twiml.say(
            { voice: "alice" },
            "For your security, provide the last four digits of your account number."
        );
        const connect = twiml.connect();
        const streamUrl = process.env.PUBLIC_URL.replace("https://", "wss://");
        connect.stream({
            url: `${streamUrl}/media`
        });
        res.type("text/xml");
        res.send(twiml.toString());
    } catch (err) {
        console.error("Voice Error:", err.message);
        res.status(500).send("Server Error");
    }
});
router.get("/call", async (req, res) => {
    try {
        const call = await makeCall();
        res.json({
            success: true,
            sid: call.sid
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});
module.exports = router;