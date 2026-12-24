const root = document.documentElement;
const themeButton = document.querySelector(".theme");
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function isDark() {
  return root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
}

function updateThemeButton() {
  themeButton.setAttribute("aria-pressed", isDark());
  themeButton.title = isDark() ? "Switch to light mode" : "Switch to dark mode";
}

function toggleTheme() {
  root.dataset.theme = isDark() ? "light" : "dark";
  updateThemeButton();
  try {
    localStorage.setItem("lisbet-theme", root.dataset.theme);
  } catch { /* Keep the selection for this page when storage is unavailable. */ }
}

themeButton.addEventListener("click", () => {
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(toggleTheme);
  } else {
    toggleTheme();
  }
});
systemDark.addEventListener("change", updateThemeButton);
updateThemeButton();
themeButton.hidden = false;

const details = document.querySelector("#citing-lisbet details");
details.hidden = true;

for (const button of document.querySelectorAll("[data-copy]")) {
  const source = document.getElementById(button.dataset.copy);
  const icon = button.querySelector("use");
  const status = button.closest("section").querySelector('[role="status"]');
  let reset;

  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(source.textContent);
      status.classList.remove("manual");
      status.textContent = source.id === "install" ? "Command copied" : "BibTeX copied";
      icon.setAttribute("href", "#check");
      reset = setTimeout(() => {
        icon.setAttribute("href", "#copy");
        status.textContent = "";
      }, 1800);
    } catch {
      // Keep the source usable on insecure connections or when permission is denied.
      icon.setAttribute("href", "#copy");
      status.classList.add("manual");
      status.textContent = "Copy the selected text manually.";
      if (details.contains(source)) {
        details.hidden = false;
        details.open = true;
      }
      source.scrollIntoView({ block: "nearest" });
      window.getSelection().selectAllChildren(source);
    }
  });
  button.hidden = false;
}
