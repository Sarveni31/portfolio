const yearElement = document.getElementById("year");
const themeToggleButton = document.getElementById("theme-toggle");
const THEME_KEY = "portfolio-theme";

yearElement.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeToggleButton.textContent = "☀️";
} else {
  themeToggleButton.textContent = "🌙";
}

themeToggleButton.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeToggleButton.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
});
