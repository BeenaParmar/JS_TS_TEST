function fetchAccountDetails() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                holderName: "Aarav Sharma",
                balance: 25000,
                status: "Active"
            });
        }, 1000);
    });
}

fetchAccountDetails().then((details) => {
    console.log(details);
});