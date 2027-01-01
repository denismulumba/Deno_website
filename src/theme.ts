// Light/dark switch. Runs in <head>, before the first paint, so the page never flashes the wrong theme.
const key = "theme";
const system = matchMedia("(prefers-color-scheme: dark)");

// Storage can be blocked by the browser; the switch then works for this visit only.
let choice: string | null = null;
try { choice = localStorage.getItem(key); } catch {}

const button = (): HTMLButtonElement | null => document.querySelector("#theme");
function apply(): void {
  const dark = choice ? choice === "dark" : system.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const b = button();
  if (b) b.textContent = dark ? "Light mode" : "Dark mode";
}

apply();
system.addEventListener("change", apply);
document.addEventListener("DOMContentLoaded", () => {
  const b = button()!;
  b.hidden = false;
  apply();
  b.addEventListener("click", () => {
    choice = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, choice); } catch {}
    apply();
  });
});
