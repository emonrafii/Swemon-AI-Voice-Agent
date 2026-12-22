function verifyLastFour(account, input){
    if(!account || !account.accountNo)
        return false;
    const lastFour = account.accountNo.slice(-4);
    return lastFour === input.trim();

}
module.exports = {verifyLastFour};