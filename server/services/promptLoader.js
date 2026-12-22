const fs = require("fs");
const path = require("path");
const systemPrompt = fs.readFileSync(
    path.join(__dirname, "../prompts/system.txt"),"utf8"
);
module.exports = systemPrompt;