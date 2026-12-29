import { SESSION_SNAPSHOT_STORAGE_KEY } from "@/features/auth/constants/session-snapshot";
import { THEME_STORAGE_KEY } from "@/features/theme/constants";

export const FIRST_PAINT_SCRIPT = `
(() => {
  var root = document.documentElement;
  var read = (key) => {
    try { return window.localStorage.getItem(key); } catch { return null; }
  };
  var stored = read(${JSON.stringify(THEME_STORAGE_KEY)});
  var theme = stored === "light" || stored === "dark"
    ? stored
    : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  try {
    var snapshot = JSON.parse(read(${JSON.stringify(SESSION_SNAPSHOT_STORAGE_KEY)}) || "null");
    if (snapshot && snapshot.state && snapshot.state.status === "authenticated") {
      root.setAttribute("data-session", "signed-in");
    }
  } catch {}
})();
`;
