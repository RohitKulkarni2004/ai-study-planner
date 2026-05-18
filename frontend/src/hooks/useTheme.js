import { useEffect } from "react";
import useThemeStore from "../store/themeStore";

export const useTheme = () => {
  const { theme, setTheme, toggleTheme, initTheme, isDark } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, []);

  return {
    theme,
    setTheme,
    toggleTheme,
    isDark: isDark(),
    isLight: !isDark(),
    isSystem: theme === "system",
  };
};
