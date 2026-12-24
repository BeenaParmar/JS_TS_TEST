accounts = [{a:1}, {a:2}, {a:3}, {a:4}, {a:5}];
let [account1, account2, account3, account4, account5] = accounts;

let acountsbalance = [{balance1: 2000}, {balance2: 3000}, {balance3: 3000}, {balance4: 4000}, {balance5: 5000}];
let [balance1, balance2, balance3, balance4, balance5] = acountsbalance;

function totalbalance(){
    let total = balance1.balance1 + balance2.balance2 + balance3.balance3 + balance4.balance4 + balance5.balance5;
    console.log(`Total Balance: ${total}`);
}
const accounts = [
    { accountId: "A101", balance: 25000 },
    { accountId: "A102", balance: 18000 },
    { accountId: "A103", balance: 32000 }
];

function getTotalBalance(accountList) {
    return accountList.reduce(
        (total, account) => total + account.balance,
        0
    );
}

console.log(`Total branch balance: Rs. ${getTotalBalance(accounts)}`);
