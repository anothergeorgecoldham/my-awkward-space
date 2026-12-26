(() => {
  let preference = "dark";
  try { preference = localStorage.getItem("theme") || "dark"; } catch {}
  const dark = preference === "system" ? matchMedia("(prefers-color-scheme: dark)").matches : preference !== "light";
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
})();
