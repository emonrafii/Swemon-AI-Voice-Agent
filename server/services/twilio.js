const twilio = require("twilio");
const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);
async function makeCall() {
    const call = await client.calls.create({
        to: process.env.MY_PHONE_NUMBER,
        from: process.env.TWILIO_PHONE_NUMBER,
        url: `${process.env.PUBLIC_URL}/voice?number=${process.env.MY_PHONE_NUMBER}`
    });
    return call;
}
module.exports = {makeCall};