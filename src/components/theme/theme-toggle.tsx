"use client";
import { Moon, Sun } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const THEME_KEY = "zaref-theme";

/**
 * Switches between the black and the white theme and remembers the choice in this browser. The theme lives on
 * <html data-theme>, set before the first paint by the script in the root layout; both icons are in the page and CSS
 * shows the right one, so nothing flickers while the page loads.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode: the choice lasts for this page only */ }
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-9", className)}>
      <Sun size={17} strokeWidth={1.5} className="only-dark" aria-hidden="true" />
      <Moon size={17} strokeWidth={1.5} className="only-light" aria-hidden="true" />
    </button>
  );
}
