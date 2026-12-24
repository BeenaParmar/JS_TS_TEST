const customers = [
    { name: "Aarav", creditScore: 820 },
    { name: "Meera", creditScore: 760 },
    { name: "Kabir", creditScore: 810 }
];

function getHighCreditCustomers(customerList) {
    return customerList.filter((customer) => customer.creditScore > 800);
}

console.log(getHighCreditCustomers(customers));