function changeTheme(theme) {
    document.body.classList.remove("light-theme", "dark-theme");
    document.body.classList.add(`${theme}-theme`);
    localStorage.setItem("bankTheme", theme);
}

const savedTheme = localStorage.getItem("bankTheme") || "light";
changeTheme(savedTheme);