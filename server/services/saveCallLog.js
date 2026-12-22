const CallLog = require("../model/callLogs");
const {getConversation} = require("./conversationMemory");
async function saveCallLog(data){
    const conversation = getConversation(data.callSid);
    await CallLog.create({
        callSid:data.callSid,
        phoneNumber:data.phoneNumber,
        account:data.accountId,
        conversation:conversation,
        duration:data.duration,
        status:data.status || "Solved",
    });
}
module.exports={saveCallLog};