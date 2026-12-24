const { transfer } = require("./18");

const sender = { holderName: "Aarav", balance: 25000 };
const receiver = { holderName: "Meera", balance: 18000 };

transfer(sender, receiver, 3000);
console.log(sender);
console.log(receiver);
