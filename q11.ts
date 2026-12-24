class AccountingDetail {
    fullname: string;
    accountid: number;
    Accountbalance: number;
    constructor(fullname: string, accountid: number, Accountbalance: number){
        this.fullname = fullname;
        this.accountid = accountid;
        this.Accountbalance = Accountbalance;
    }


    displaydetails(){
        console.log(`Full Name: ${this.fullname}`);
        console.log(`Account ID: ${this.accountid}`);
        console.log(`Account Balance: ${this.Accountbalance}`);
    }


}
class Accounting {
    constructor(
        public fullname: string,
        public accountId: number,
        public Accountbalance: number
    ) {}

    displayDetails(): void {
        console.log(`Full Name: ${this.fullname}`);
        console.log(`Account ID: ${this.accountId}`);
        console.log(`Account Balance: Rs. ${this.Accountbalance}`);
    }
}

const accounting = new Accounting("Aarav Sharma", 1001, 25000);
console.log(accounting.fullname);
console.log(accounting.accountId);
console.log(accounting.Accountbalance);
accounting.displayDetails();