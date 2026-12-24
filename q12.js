class InvalidReferralCode extends Error {
    constructor(code) {
        super(`Invalid referral code: ${code}`);
        this.name = "InvalidReferralCode";
    }
}

function openAccount(holderName, referralCode) {
    const validCodes = ["BANK100", "WELCOME25"];
    if (!validCodes.includes(referralCode)) {
        throw new InvalidReferralCode(referralCode);
    }
    return `${holderName}'s account was opened successfully.`;
}

try {
    console.log(openAccount("Aarav Sharma", "WRONG123"));
} catch (error) {
    if (error instanceof InvalidReferralCode) {
        console.error(error.name + ": " + error.message);
    }
}