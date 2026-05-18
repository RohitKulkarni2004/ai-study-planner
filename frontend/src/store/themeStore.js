import { create } from "zustand";
import { persist } from "zustand/middleware";

const applyTheme = (theme) => {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
  } else if (theme === "light") {
    root.classList.remove("dark");
    root.classList.add("light");
  } else {
    // system
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (prefersDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }
};

const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: "dark", // default: dark

      setTheme: (theme) => {
        set({ theme });
        applyTheme(theme);
      },

      toggleTheme: () => {
        const current = get().theme;
        const next = current === "dark" ? "light" : "dark";
        set({ theme: next });
        applyTheme(next);
      },

      initTheme: () => {
        const { theme } = get();
        applyTheme(theme);

        // Listen for system changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", () => {
          if (get().theme === "system") {
            applyTheme("system");
          }
        });
      },

      isDark: () => {
        const { theme } = get();
        if (theme === "system") {
          return window.matchMedia("(prefers-color-scheme: dark)").matches;
        }
        return theme === "dark";
      },
    }),
    {
      name: "study-planner-theme",
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);

export default useThemeStore;
