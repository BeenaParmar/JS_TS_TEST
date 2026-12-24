function fetchTransactionHistory() {
    return Promise.resolve([
        { id: 501, type: "Deposit", amount: 5000 },
        { id: 502, type: "Withdrawal", amount: 1200 },
        { id: 503, type: "Transfer", amount: 2500 }
    ]);
}

async function displayCustomerTransactions() {
    const transactions = await fetchTransactionHistory();
    console.log("Customer Transaction History:");
    transactions.forEach((transaction) => {
        console.log(
            `#${transaction.id}: ${transaction.type} - Rs. ${transaction.amount}`
        );
    });
}

displayCustomerTransactions();