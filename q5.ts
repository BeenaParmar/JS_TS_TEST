function getAccountInfo<T>(info: T): T {
    return info;
}

console.log(getAccountInfo<string>("Aarav Sharma"));
console.log(getAccountInfo<number>(1001));
console.log(getAccountInfo<number>(25000));