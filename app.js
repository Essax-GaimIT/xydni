const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const announcement = document.querySelector(".announcement");
const closeAnnouncement = document.querySelector(".announce-close");
const newsletterForm = document.querySelector(".newsletter-form");
const themeButton = document.querySelector(".theme-toggle");
const root = document.documentElement;

const savedTheme = (() => {
  try { return localStorage.getItem("xydni-theme"); } catch { return null; }
})();
if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
function updateThemeControl() {
  const dark = root.dataset.theme === "dark" ||
    (!root.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  if (!themeButton) return;
  themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeButton.querySelector(".theme-icon").textContent = dark ? "☼" : "◐";
  themeButton.title = dark ? "Switch to light theme" : "Switch to dark theme";
}
themeButton?.addEventListener("click", () => {
  const currentlyDark = root.dataset.theme === "dark" ||
    (!root.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = currentlyDark ? "light" : "dark";
  try { localStorage.setItem("xydni-theme", root.dataset.theme); } catch {}
  updateThemeControl();
});
window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
  if (!root.dataset.theme) updateThemeControl();
});
updateThemeControl();

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !expanded);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
      menuButton.focus();
    }
  });
}
closeAnnouncement?.addEventListener("click", () => announcement?.remove());

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = newsletterForm.querySelector("input[type='email']");
  const message = newsletterForm.querySelector(".form-message");
  if (!email?.checkValidity()) { email?.reportValidity(); return; }
  message.textContent = "Thanks for your interest! Newsletter sign-up is not connected yet.";
  message.classList.add("is-success");
  newsletterForm.reset();
});
