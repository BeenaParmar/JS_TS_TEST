let accountbalance = [{balance1: 2000}, {balance2: 3000}, {balance3: 3000}, {balance4: 4000}, {balance5: 5000}];
let [balance1, balance2, balance3, balance4,balance5] = accountbalance;

  function accountbalance(){
    if(balance1 > 1000){
      console.log(`Balance 1: ${balance1}`);
    }
    if(balance2 > 1000){
      console.log(`Balance 2: ${balance2}`);
    }
    if(balance3 > 1000){
      console.log(`Balance 3: ${balance3}`);
    }
    if(balance4 > 1000){
      console.log(`Balance 4: ${balance4}`);
    }
    if(balance5 > 1000){
      console.log(`Balance 5: ${balance5}`);
    }

    else{
        console.log("balance should be more thane 1000");
    }
  }
const MINIMUM_BALANCE = 1000;

function checkBalance(balance) {
    if (balance < MINIMUM_BALANCE) {
        throw new Error(
            `Balance cannot fall below the minimum of Rs. ${MINIMUM_BALANCE}`
        );
    }
    return balance;
}

try {
    checkBalance(750);
} catch (error) {
    console.error(error.message);
}