const { createDeepgramConnection } = require("../services/deepgram");
const { askOmniRoute } = require("../services/omniroute");
const { getSession, updateSession, removeSession } = require("../services/callSession");
const { generateSpeech } = require("../services/deepgramTTS");
const { getAccountContext } = require("../services/accountContext");
const { createConversation, addMessage, getConversation, removeConversation} = require("../services/conversationMemory");
const { verifyLastFour } = require("../services/accountVerification");
const Account = require("../model/account");
const { getCard, blockCard, activateCard, verifySecurityAnswer, resetPin, getSecurityQuestion} = require("../services/cardService");
const {saveCallLog}=require("../services/saveCallLog");

module.exports = function mediaStream(ws, req) {
    let account;
    let deepgram;
    let streamSid;
    let callSid;
    let accountId;
    let callEnding = false;
    let verified = false;
    let callStartTime;
    let phoneNumber;
    let callSaved=false;
    
    ws.on("message", async (message) => {
        const data = JSON.parse(message);
        switch(data.event){
            case "connected":
                console.log("Event: connected");
                break;
            case "start":
                console.log("Event: start");
                streamSid = data.start.streamSid;
                callSid = data.start.callSid;
                callStartTime = Date.now();
                const session = getSession(callSid);
                if (!session) {
                    console.log("Session not found");
                    ws.close();
                    return;
                }
                accountId = session.accountId;
                account = await Account.findById(accountId);
                if(!account){
                    ws.close();
                    return;
                }
                phoneNumber = account.number;
                verified = session.verified;
                createConversation(callSid);
                console.log("Stream SID:", streamSid);
                console.log("Call SID:", callSid);
                console.log("Account ID:", accountId);
                deepgram = createDeepgramConnection(
                    async (transcript)=>{
                        if(callEnding)
                            return;
                        if(!verified){
                            const lowerTranscript = transcript.toLowerCase();
                            const dontKnowWords = [
                                "i don't know",
                                "dont know",
                                "forgot",
                                "i forgot",
                                "can't remember",
                                "cannot remember",
                                "don't remember",
                                "not sure",
                                "i have no idea"
                            ];
                            const dontKnow = dontKnowWords.some(word =>lowerTranscript.includes(word));
                            if(dontKnow){
                                const message = "I understand. For your security, I need to verify your identity before accessing account information. Please use another verification method or contact customer support.";
                                const audio = await generateSpeech(message);
                                if(audio){
                                    ws.send(
                                        JSON.stringify({
                                            event:"media", streamSid,
                                            media:{payload: audio.toString("base64")}
                                        })
                                    );
                                }
                                return;
                            }
                            const input = transcript .replace(/\D/g,"");
                            const matched = verifyLastFour(account, input);
                            if(matched){
                                console.log("Customer verified");
                                verified = true;
                                updateSession(callSid,{verified:true});
                                const message = "Thank you. Verification successful. How may I help you today?";
                                addMessage(callSid, "assistant", message);
                                const audio = await generateSpeech(message);
                                if(audio){
                                    ws.send(
                                        JSON.stringify({
                                            event:"media", streamSid,
                                            media:{payload: audio.toString("base64")}
                                        })
                                    );
                                }
                                return;
                            }
                            const currentSession = getSession(callSid);
                            const attempts = (currentSession.verificationAttempts || 0) + 1;
                            updateSession(callSid, {verificationAttempts: attempts});
                            if(attempts >= 3){
                                console.log("Verification failed");
                                const message = "I’m sorry, verification was unsuccessful. I cannot provide account information at this time.";
                                const audio = await generateSpeech(message);
                                if(audio){
                                    ws.send(
                                        JSON.stringify({
                                            event: "media", streamSid,
                                            media:{payload: audio.toString("base64")}
                                        })
                                    );
                                }
                                callEnding = true;
                                setTimeout(()=>{
                                    if(deepgram)
                                        deepgram.finish();
                                    removeSession(callSid);
                                    removeConversation(callSid);
                                    ws.close();
                                }, 4000);
                                return;
                            }
                            const retryMessage = "Sorry, that information does not match. Please try again.";
                            const audio = await generateSpeech(retryMessage);
                            if(audio){
                                ws.send(
                                    JSON.stringify({
                                        event:"media", streamSid,
                                        media:{payload: audio.toString("base64")}
                                    })
                                );
                            }
                            return;
                        }
                        const endWords = [
                            "bye",
                            "goodbye",
                            "thank you",
                            "thanks",
                            "that's all",
                            "no more help",
                            "close the phone",
                            "end the call",
                            "hang up",
                            "cut the call",
                            "stop"
                        ];
                        const shouldEnd = endWords.some(word =>transcript.toLowerCase().includes(word));
                        if(shouldEnd){
                            console.log("Ending call");
                            addMessage(callSid, "user", transcript);
                            callEnding = true;
                            const goodbye ="Thank you for calling. Have a great day.";
                            addMessage(callSid, "assistant", goodbye);
                            const audio =await generateSpeech(goodbye);
                            if(audio){
                                ws.send(
                                    JSON.stringify({
                                        event:"media", streamSid,
                                        media:{payload: audio.toString("base64")}})
                                );
                            }
                            if(!callSaved){
                                await saveCallLog({
                                    callSid,
                                    phoneNumber,
                                    accountId,
                                    duration: Math.floor((Date.now()-callStartTime)/1000)
                                });
                                callSaved = true;
                            }
                            setTimeout(()=>{
                                if(deepgram)
                                    deepgram.finish();
                                if(callSid){
                                    removeSession(callSid);
                                    removeConversation(callSid);
                                }
                                ws.close();
                            },4000);
                            return;
                        }

                        const session = getSession(callSid);
                        if(session?.cardAction === "BLOCK_CONFIRM"){
                            const answer = transcript.toLowerCase();
                            if(answer.includes("yes")){
                                const card = await getCard(accountId);
                                if (!card) {
                                    updateSession(callSid,{ cardAction:null });
                                    const reply = "I could not find your card information.";
                                    addMessage(callSid, "assistant", reply);
                                    const audio = await generateSpeech(reply);
                                    ws.send(JSON.stringify({
                                        event:"media",
                                        streamSid, media:{
                                            payload:audio.toString("base64")
                                        }
                                    }));
                                    return;
                                }
                                if(card.status === "Blocked"){
                                    updateSession(callSid,{
                                        cardAction:null
                                    });
                                    const reply = "Your card is already blocked.";
                                    addMessage(callSid, "assistant", reply);
                                    const audio = await generateSpeech(reply);
                                    ws.send(JSON.stringify({
                                        event:"media",
                                        streamSid,media:{
                                            payload:audio.toString("base64")
                                        }
                                    }));
                                    return;
                                }
                                await blockCard(accountId);
                                updateSession(callSid,{
                                    cardAction:null,
                                    pinResetAttempts:0
                                });
                                const reply = "Your card has been blocked successfully.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }   
                            if(answer.includes("no")){
                                updateSession(callSid,{
                                    cardAction:null
                                });
                                const reply = "Okay, I will not block your card.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            const reply = "Please say yes if you want to block your card, or no if you want to cancel.";
                            addMessage(callSid, "assistant", reply);
                            const audio = await generateSpeech(reply);
                            ws.send(JSON.stringify({
                                event:"media",
                                streamSid, media:{
                                    payload:audio.toString("base64")
                                }
                            }));
                            return;
                        }
                        if(session?.cardAction === "ACTIVATE_CONFIRM"){
                            const answer = transcript.toLowerCase();
                            if(answer.includes("yes")){
                                const card = await getCard(accountId);
                                if(card.status === "Active"){
                                    updateSession(callSid,{
                                        cardAction:null
                                    });
                                    const reply = "Your card is already active.";
                                    addMessage(callSid, "assistant", reply);
                                    const audio = await generateSpeech(reply);
                                    ws.send(JSON.stringify({
                                        event:"media",
                                        streamSid, media:{
                                            payload:audio.toString("base64")
                                        }
                                    }));
                                    return;
                                }
                                await activateCard(accountId);
                                updateSession(callSid,{
                                    cardAction:null
                                });
                                const reply = "Your card has been activated successfully.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            if(answer.includes("no")){
                                updateSession(callSid,{
                                    cardAction:null
                                });
                                const reply = "Okay, I will keep your card blocked.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            const reply = "Please say yes to activate your card, or no to cancel.";
                            addMessage(callSid, "assistant", reply);
                            const audio = await generateSpeech(reply);
                            ws.send(JSON.stringify({
                                event:"media",
                                streamSid, media:{
                                    payload:audio.toString("base64")
                                }
                            }));
                            return;
                        }

                        const currentSession = getSession(callSid);
                        if(currentSession?.cardAction === "RESET_PIN_SECURITY"){
                            const answer = transcript.trim();
                            const matched = await verifySecurityAnswer(
                                accountId,
                                answer
                            );
                            if(matched){
                                const newPin = await resetPin(accountId);
                                updateSession(callSid,{
                                    cardAction:null,
                                    pinResetAttempts:0
                                });
                                const reply = `Your PIN has been reset successfully. Your temporary PIN is ${newPin}.`;
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            const attempts = (currentSession.pinResetAttempts || 0) + 1;
                            updateSession(callSid,{
                                pinResetAttempts:attempts
                            });
                            if(attempts >= 3){
                                await blockCard(accountId);
                                updateSession(callSid,{
                                    cardAction:null,
                                    pinResetAttempts:0
                                });
                                const reply = "Your card has been blocked for security reasons because of multiple failed PIN reset attempts.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            const reply = `Sorry, the security answer is incorrect. You have ${3-attempts} attempts remaining.`;
                            addMessage(callSid, "assistant", reply);
                            const audio = await generateSpeech(reply);
                            ws.send(JSON.stringify({
                                event:"media",
                                streamSid, media:{
                                    payload:audio.toString("base64")
                                }
                            }));
                            return;
                        }

                        const lower = transcript.toLowerCase();
                        if(lower.includes("forgot") && lower.includes("pin")){
                            const card = await getCard(accountId);
                            if(!card){
                                return;
                            }
                            if(card.status === "Blocked"){
                                const reply = "Your card is currently blocked. Please activate your card before resetting your PIN.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            const question = await getSecurityQuestion(accountId);
                            if(!question){
                                const reply = "I could not find your card information.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            updateSession(callSid,{
                                cardAction:"RESET_PIN_SECURITY"
                            });
                            const reply = `To reset your PIN, please answer this security question. ${question}`;
                            addMessage(callSid, "assistant", reply);
                            const audio = await generateSpeech(reply);
                            ws.send(JSON.stringify({
                                event:"media",
                                streamSid, media:{
                                    payload:audio.toString("base64")
                                }
                            }));
                            return;
                        }

                        if(lower.includes("card")){
                            if(lower.includes("details") || lower.includes("information")){
                                const card = await getCard(accountId);
                                if(!card){
                                    const reply = "I could not find your card information.";
                                    addMessage(callSid, "assistant", reply);
                                    const audio = await generateSpeech(reply);
                                    ws.send(JSON.stringify({
                                        event:"media",
                                        streamSid,
                                        media:{
                                            payload:audio.toString("base64")
                                        }
                                    }));
                                    return;
                                }
                                const reply = `Your card ends with ${card.lastFour} and expires on ${card.expiryDate}.`;
                                addMessage(callSid,"assistant",reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            if(lower.includes("activate") || lower.includes("unblock")){
                                updateSession(callSid,{
                                    cardAction:"ACTIVATE_CONFIRM"
                                });
                                const reply = "I can activate your card. Would you like me to continue? Please say yes or no.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                            if(lower.includes("lost") || lower.includes("block")){
                                updateSession(callSid,{
                                    cardAction:"BLOCK_CONFIRM"
                                });
                                const reply = "I can block your card. Would you like me to continue? Please say yes or no.";
                                addMessage(callSid, "assistant", reply);
                                const audio = await generateSpeech(reply);
                                ws.send(JSON.stringify({
                                    event:"media",
                                    streamSid, media:{
                                        payload:audio.toString("base64")
                                    }
                                }));
                                return;
                            }
                        }
                        addMessage(callSid, "user", transcript);
                        const context = await getAccountContext(accountId);
                        const messages = getConversation(callSid);
                        const aiResponse = await askOmniRoute( messages, context, verified);
                        console.log("🤖 AI:", aiResponse);
                        if(!aiResponse)
                            return;
                        addMessage(callSid, "assistant", aiResponse);
                        const audio = await generateSpeech(aiResponse);
                        if(!audio)
                            return;
                        console.log("Audio Generated:", audio.length);
                        ws.send(
                            JSON.stringify({
                                event: "media",
                                streamSid: streamSid,
                                media: {payload: audio.toString("base64")}
                            })
                        );
                    }
                );
                break;
            case "media":
                if(!deepgram)
                    return;
                const audio = Buffer.from(data.media.payload, "base64");
                deepgram.send(audio);
                break;
            case "stop":
                console.log("Event: stop");
                if(!callSaved){
                    await saveCallLog({
                        callSid,
                        phoneNumber,
                        accountId,
                        duration: Math.floor((Date.now()-callStartTime)/1000)
                    });
                    callSaved = true;
                }
                if (deepgram)
                    deepgram.finish();
                if (callSid){
                    removeSession(callSid);
                    removeConversation(callSid);
                }
                break;
        }
    });
    ws.on("close", async () => {
        console.log("Twilio Disconnected");
        if(!callSaved && callSid){
            await saveCallLog({
                callSid,
                phoneNumber,
                accountId,
                duration: Math.floor((Date.now()-callStartTime)/1000)
            });
            callSaved = true;
        }
        if(deepgram)
            deepgram.finish();
        if(callSid){
            removeSession(callSid);
            removeConversation(callSid);
        }
    });
};