const depositForm = document.getElementById("depositForm");

depositForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("depositName").value.trim();
    const amount = Number(document.getElementById("depositAmount").value);
    const tenure = document.getElementById("depositTenure").value.trim();

    if (name === "") {
        alert("Deposit name cannot be empty.");
        return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Amount must be a positive number.");
        return;
    }

    localStorage.setItem("fixedDeposit", JSON.stringify({ name, amount, tenure }));
    alert("Fixed deposit details stored successfully.");
});