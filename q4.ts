abstract class bankUser{
    abstract getdetails():void;
    abstract getroles():void;

}

class accountHolder extends bankUser{
    getdetails(): void {
        console.log("Account Holder Details");
    }
    getroles(): void {
        console.log("Account Holder Roles");
    }
}

class Managers extends bankUser{
    getdetails(): void {
        console.log("Manager Details");
    }
    getroles(): void {
        console.log("Manager Roles");
    }
}

abstract class BankUser {
    abstract getDetails(): string;
    abstract getRole(): string;
}

class AccountHolder extends BankUser {
    constructor(private name: string, private accountId: number) {
        super();
    }

    getDetails(): string {
        return `${this.name}, Account ID: ${this.accountId}`;
    }

    getRole(): string {
        return "Account Holder";
    }
}

class Manager extends BankUser {
    constructor(private name: string, private branch: string) {
        super();
    }

    getDetails(): string {
        return `${this.name}, Branch: ${this.branch}`;
    }

    getRole(): string {
        return "Manager";
    }
}

const users: BankUser[] = [
    new AccountHolder("Aarav Sharma", 1001),
    new Manager("Meera Patel", "Main Branch")
];

users.forEach((user) => {
    console.log(`${user.getRole()}: ${user.getDetails()}`);
});
