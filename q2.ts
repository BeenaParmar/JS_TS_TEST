class Customer{
    name:string;
    customerid:number;
    accounttype:string;
    address:string;
    constructor(name:string, customerid:number, accounttype:string, address:string){
        this.name = name;
        this.customerid = customerid;
        this.accounttype = accounttype;
        this.address = address;
    }

    displayinfo(){
        console.log(`name:$(this.name)`);
        console.log(`customerid:$(this.customerid)`);
        console.log(`accounttype:$(this.accounttype)`);
        console.log(`address:$(this.address)`);
        
    }
}
class Customers {
    constructor(
        public name: string,
        public customerId: number,
        public accountType: string,
        public address: string
    ) {}

    showInfo(): void {
        console.log(`Name: ${this.name}`);
        console.log(`Customer ID: ${this.customerId}`);
        console.log(`Account Type: ${this.accountType}`);
        console.log(`Address: ${this.address}`);
    }
}

const customers = new Customers(
    "Aarav Sharma",
    1001,
    "Savings",
    "Mumbai, India"
);
customers.showInfo();