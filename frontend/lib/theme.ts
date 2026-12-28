// The <html> class is the source of truth for the theme
export const applyTheme = (isDark: boolean) => {
  document.documentElement.classList.toggle("dark", isDark);
  localStorage.setItem("bibhav_theme", isDark ? "dark" : "light");
};

export const toggleTheme = () =>
  applyTheme(!document.documentElement.classList.contains("dark"));
