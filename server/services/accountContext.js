const Account = require("../model/account");
const Transaction = require("../model/transaction");
const Card = require("../model/card");

async function getAccountContext(accountId) {
    const account = await Account.findById(accountId);
    if (!account) return null;
    const transactions = await Transaction.find({account: accountId})
    .sort({createdAt:-1})
    .limit(5);
    const card = await Card.findOne({
        account: accountId
    });
    return {
        name: account.name,
        accountNo: account.accountNo,
        balance: account.balance,
        transactions,
        card: card ? {
            lastFour: card.lastFour,
            expiryDate: card.expiryDate,
            status: card.status
        } : null
    };
}
module.exports = { getAccountContext };