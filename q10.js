let account = [{a: 1}, {a: 2}, {a: 3}, {a: 4}, {a: 5}];
let [a, b, c, d, e] = account;
console.log(a.a);

console.log(b.a);

const accounts = [
    { accountNumber: "A101", holder: "Aarav" },
    { accountNumber: "A102", holder: "Meera" },
    { accountNumber: "A103", holder: "Kabir" }
];

const [firstAccount, secondAccount, ...remainingAccounts] = accounts;
const accountNumbers = accounts.map((account) => account.accountNumber);

console.log(accountNumbers);
console.log(firstAccount.accountNumber);
console.log(secondAccount.accountNumber);

const { accountNumber, holder } = firstAccount;
console.log({ accountNumber, holder });
