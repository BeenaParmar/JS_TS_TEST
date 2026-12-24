const addInterest = function (balances) {
    return balances.map((balance) => balance * 1.05);
};

const balances = [10000, 25000, 40000];
console.log(addInterest(balances));
