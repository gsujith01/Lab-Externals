const toggleBtn = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

// Load saved theme preference if available
const savedTheme = localStorage.getItem("campus-theme");
if (savedTheme === "dark") {
  rootElement.setAttribute("data-theme", "dark");
  toggleBtn.textContent = "☀️ Light Mode";
}

// Toggle theme on button click
toggleBtn.addEventListener("click", () => {
  const isDark = rootElement.getAttribute("data-theme") === "dark";

  if (isDark) {
    rootElement.removeAttribute("data-theme");
    toggleBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("campus-theme", "light");
  } else {
    rootElement.setAttribute("data-theme", "dark");
    toggleBtn.textContent = "☀️ Light Mode";
    localStorage.setItem("campus-theme", "dark");
  }
});