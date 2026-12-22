const Knowledge = require("../model/knowledge");
async function getKnowledgeContext() {
    try {
        const knowledge = await Knowledge.find().lean();
        if (!knowledge.length) {
            return "";
        }
        return knowledge
            .map(item => {
                return `Question: ${item.question}
                Answer: ${item.answer}`;
            })
            .join("\n\n");
    } catch (err) {
        console.error("Knowledge Fetch Error:", err);
        return "";
    }
}
module.exports = {getKnowledgeContext};