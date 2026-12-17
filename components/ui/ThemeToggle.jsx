"use client";

import { useEffect } from "react";

export default function ThemeToggle() {
  useEffect(() => {
    // Permanently set dark mode
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
    localStorage.setItem("theme", "dark");
  }, []);

  // Return null since we don't need the toggle UI anymore
  return null;
}