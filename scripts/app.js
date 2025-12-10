function saveTask(){
    const title = $('#txtTitle').val();
    const description = $('#txtDescription').val();
    const color = $('#selColor').val();
    const date = $('#selDate').val();
    const status = $('#selStatus').val();
    const budget = $('#numBudget').val();

    const data = new Task(title, description, color, date, status, budget);
    console.log(data);
    
}
function init(){
    $('#btnSave').click(saveTask);
}
window.onload = init;

// Theme toggle button
const toggleBtn = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";
document.body.classList.add(savedTheme);
toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

// Toggle theme on click
toggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark");

    if (isDark) {
        document.body.classList.remove("dark");
        document.body.classList.add("light");
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌙";
    } else {
        document.body.classList.remove("light");
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️";
    }
});
