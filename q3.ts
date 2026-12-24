class Bank{
    static totalAccounts:number=0;
    accountlist:number[];
    constructor(){
        this.accountlist = [];
    }

    static addCount(){
        Bank.totalAccounts++;

    }

    addlist(accountid:number){
        this.accountlist.push(accountid);
    }
}
class Banks {
    static totalAccounts: number = 0;
    accountList: string[] = [];

    incrementAccountCount(): void {
        Bank.totalAccounts++;
    }

    addAccount(accountDetails: string): void {
        this.accountList.push(accountDetails);
        this.incrementAccountCount();
    }

    static getTotalAccounts(): number {
        return Bank.totalAccounts;
    }
}

const banks = new Banks();
banks.addAccount("Aarav Sharma - Savings - 1001");
banks.addAccount("Meera Patel - Current - 1002");
console.log(banks.accountList);
console.log(`Total accounts: ${Banks.getTotalAccounts()}`);