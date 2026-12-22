const { createClient } = require("@deepgram/sdk");

const deepgram = createClient(
    process.env.DEEPGRAM_API_KEY
);
async function generateSpeech(text) {
    try {
        const response = await deepgram.speak.request(
            {text},{
                model: "aura-2-thalia-en",
                encoding: "mulaw",
                sample_rate: 8000
            }
        );
        const stream = await response.getStream();
        const chunks = [];
        for await (const chunk of stream) {chunks.push(chunk);}
        return Buffer.concat(chunks);
    } catch (error) {
        console.error("TTS Error:", error.message);
        return null;
    }
}
module.exports = { generateSpeech};