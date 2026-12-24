const registrationForm = document.getElementById("registrationForm");

registrationForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name)) {
        alert("Name must contain only alphabetic characters.");
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email address.");
        return;
    }
    if (password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password)) {
        alert("Password must have 8+ characters, uppercase, lowercase and a digit.");
        return;
    }

    localStorage.setItem("bankName", name);
    localStorage.setItem("bankEmail", email);
    alert("Net banking registration details stored.");
});