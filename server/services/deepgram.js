const { createClient, LiveTranscriptionEvents } = require("@deepgram/sdk");
const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

function createDeepgramConnection(onTranscript) {
    const connection = deepgram.listen.live({
        model: "nova-3",
        language: "en",
        encoding: "mulaw",
        sample_rate: 8000,
        channels: 1,
        smart_format: true,
        punctuate: true,
        interim_results: false,
    });
    let lastTranscript = "";
    let lastTranscriptTime = 0;
    connection.on(LiveTranscriptionEvents.Open, () => {
        console.log("🟢 Deepgram Connected");
    });
    connection.on(LiveTranscriptionEvents.Close, () => {
        console.log("🔴 Deepgram Closed");
    });
    connection.on(LiveTranscriptionEvents.Error, (err) => {
        console.error("Deepgram Error:", err);
    });
    connection.on(LiveTranscriptionEvents.Transcript, async (data) => {
        const transcript = data.channel?.alternatives?.[0]?.transcript?.trim();
        if (!transcript) return;
        const clean = transcript
            .toLowerCase()
            .replace(/[.,!?]/g, "")
            .trim();
        const now = Date.now();
        if (clean === lastTranscript && (now - lastTranscriptTime) < 2000) {
            return;
        }
        lastTranscript = clean;
        lastTranscriptTime = now;
        console.log("📝", transcript);
        await onTranscript(transcript);
    }); 
    return connection;
}
module.exports = {createDeepgramConnection,};