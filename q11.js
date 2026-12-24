"use strict";
class AccountingDetails {
    fullname;
    accountid;
    Accountbalance;
    constructor(fullname, accountid, Accountbalance) {
        this.fullname = fullname;
        this.accountid = accountid;
        this.Accountbalance = Accountbalance;
    }
    displaydetails() {
        console.log(`Full Name: ${this.fullname}`);
        console.log(`Account ID: ${this.accountid}`);
        console.log(`Account Balance: ${this.Accountbalance}`);
    }
}
"use strict";

class Account {
    constructor(name, accountId, balance) {
        this.name = name;
        this.accountId = accountId;
        this.balance = balance;
    }

    displayDetails() {
        console.log(`Name: ${this.name}`);
        console.log(`Account ID: ${this.accountId}`);
        console.log(`Balance: Rs. ${this.balance}`);
    }
}

const account = new Account("Aarav Sharma", 1001, 25000);
account.displayDetails();
