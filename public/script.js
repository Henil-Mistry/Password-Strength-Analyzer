const analyzeButton = document.getElementById("analyzeBtn");
const passwordField = document.getElementById("password");
const showPassword = document.getElementById("showPassword");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

showPassword.addEventListener("change", () => {
    passwordField.type = showPassword.checked ? "text" : "password";
});

async function analyzePassword() {

    const password = passwordField.value.trim();

    if (password === "") {

        document.getElementById("enteredPassword").textContent = "-";
        document.getElementById("score").textContent = "-";
        document.getElementById("strength").textContent = "Input Required";
        document.getElementById("complexity").textContent = "-";
        document.getElementById("crackTime").textContent = "-";

        const suggestionList = document.getElementById("suggestions");
        suggestionList.innerHTML = "";

        const item = document.createElement("li");
        item.textContent = "Please enter a password before running the analysis.";
        suggestionList.appendChild(item);

        modal.style.display = "block";
        return;
    }

    document.getElementById("enteredPassword").textContent = password;

    const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ password })
    });

    const data = await response.json();

    document.getElementById("score").textContent = `${data.score}/20`;
    document.getElementById("strength").textContent = data.strength;
    document.getElementById("complexity").textContent = data.complexity;
    document.getElementById("crackTime").textContent = data.crackTime;

    const suggestionList = document.getElementById("suggestions");
    suggestionList.innerHTML = "";

    data.suggestions.forEach((suggestion) => {
        const item = document.createElement("li");
        item.textContent = suggestion;
        suggestionList.appendChild(item);
    });

    modal.style.display = "block";
}

analyzeButton.addEventListener("click", analyzePassword);

passwordField.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        analyzePassword();
    }
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});