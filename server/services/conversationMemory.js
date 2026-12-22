const conversations = new Map();
function createConversation(callSid){
    conversations.set(callSid, []);
}
function addMessage(callSid, role, content){
    const conversation = conversations.get(callSid);
    if(!conversation)
        return;
    conversation.push({
        role,
        text: content,
        time:new Date()
    });
    if(conversation.length > 20){
        conversation.splice(0, conversation.length - 20);
    }
}
function getConversation(callSid){
    return conversations.get(callSid) || [];
}
function removeConversation(callSid){
    conversations.delete(callSid);
}
module.exports = {createConversation, addMessage, getConversation, removeConversation};