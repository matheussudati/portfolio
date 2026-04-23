"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      aria-label="Alternar tema"
      className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-border text-fg transition-colors hover:bg-bg-soft dark:border-border-dark dark:text-fg-dark dark:hover:bg-bg-darkSoft"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.i
          key={isDark ? "moon" : "sun"}
          initial={{ y: -18, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 18, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.25 }}
          className={`bx ${isDark ? "bx-moon" : "bx-sun"} text-lg`}
        />
      </AnimatePresence>
    </button>
  );
}
