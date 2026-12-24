function transfer(fromAccount, toAccount, amount) {
    if (amount <= 0) {
        throw new Error("Transfer amount must be positive.");
    }
    if (fromAccount.balance < amount) {
        throw new Error("Insufficient balance.");
    }

    fromAccount.balance -= amount;
    toAccount.balance += amount;
    return { fromAccount, toAccount };
}

module.exports = { transfer };
