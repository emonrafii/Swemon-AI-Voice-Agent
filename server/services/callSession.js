const sessions = new Map();
function setSession(callSid, accountId){
    sessions.set(callSid,{accountId, verified:false, verificationAttempts:0, cardAction:null, pinResetAttempts:0});
}
function getSession(callSid) {
    return sessions.get(callSid);
}
function updateSession(callSid, data){
    const session = sessions.get(callSid);
    if(!session)
        return;
    sessions.set(callSid, {...session,...data});
}
function removeSession(callSid) {
    sessions.delete(callSid);
}
module.exports = {setSession, getSession, updateSession, removeSession,};