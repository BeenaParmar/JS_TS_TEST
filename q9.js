const pinInput = document.getElementById("pin");
const togglePin = document.getElementById("togglePin");

togglePin?.addEventListener("click", () => {
    const isHidden = pinInput.type === "password";
    pinInput.type = isHidden ? "text" : "password";
    togglePin.textContent = isHidden ? "Hide PIN" : "Show PIN";
});