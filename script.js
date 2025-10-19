const toggleBtn = document.getElementById("dark-toggle");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark"));
    toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });

  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️";
  }
}