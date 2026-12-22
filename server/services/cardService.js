const Card = require("../model/card");

function generatePin(){
    return Math.floor(1000 + Math.random()*9000).toString();}
async function getCard(accountId){
    const card = await Card.findOne({
        account: accountId
    });
    if(!card)
        return null;
    return {
        lastFour: card.lastFour,
        expiryDate: card.expiryDate,
        status: card.status
    };
}
async function blockCard(accountId){
    return await Card.findOneAndUpdate({
            account: accountId
        }, {
            status:"Blocked"
        }, {
            new:true
        }
    );
}
async function activateCard(accountId){
    return await Card.findOneAndUpdate(
        {
            account: accountId
        }, {
            status:"Active"
        }, {
            new:true
        }
    );
}
async function verifySecurityAnswer(accountId, answer){
    const card = await Card.findOne({
        account: accountId
    });
    if(!card)
        return false;
    return (
        card.securityAnswer.toLowerCase() === answer.toLowerCase()
    );
}
async function resetPin(accountId){
    const newPin = generatePin();
    const card = await Card.findOneAndUpdate({
            account:accountId
        }, {
            pin:newPin
        }, {
            new:true
        }
    );
    return {newPin, card};
}
async function getSecurityQuestion(accountId){
    const card = await Card.findOne({ account: accountId });
    if(!card) return null;
    return card.securityQuestion;
}
module.exports={getCard, blockCard, activateCard, verifySecurityAnswer, resetPin, getSecurityQuestion};