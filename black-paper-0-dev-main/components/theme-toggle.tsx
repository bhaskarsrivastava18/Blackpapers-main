"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ isTransparent = false }: { isTransparent?: boolean }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        className="p-2 rounded-full bg-white/5 ring-1 ring-white/10 text-white/50 transition"
        aria-label="Toggle theme"
      >
        <Sun className="w-4 h-4" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  const buttonClass = isTransparent
    ? "bg-white/5 hover:bg-white/10 ring-1 ring-white/10 hover:ring-white/20 text-white hover:text-white/80"
    : "bg-foreground/5 hover:bg-foreground/10 ring-1 ring-foreground/10 hover:ring-foreground/20 text-foreground hover:text-accent shadow-sm";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`relative p-2 rounded-full transition-all duration-300 group ${buttonClass}`}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <Sun
        className={`w-4 h-4 absolute inset-0 m-auto transition-all duration-300 ${
          isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
        }`}
      />
      <Moon
        className={`w-4 h-4 transition-all duration-300 ${
          isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
        }`}
      />
    </button>
  );
}
