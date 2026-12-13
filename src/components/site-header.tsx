"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

type ThemePreference = "system" | "light" | "dark";

function applyTheme(theme: ThemePreference) {
  const root = document.documentElement;

  if (theme === "system") {
    root.removeAttribute("data-theme");
    return;
  }

  root.dataset.theme = theme;
}

export function SiteHeader() {
  const themeSelect = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem("bynox-theme");
      if (storedTheme === "system" || storedTheme === "light" || storedTheme === "dark") {
        if (themeSelect.current) themeSelect.current.value = storedTheme;
        applyTheme(storedTheme);
      }
    } catch {
      // The system preference remains active if browser storage is unavailable.
    }
  }, []);

  function handleThemeChange(value: ThemePreference) {
    applyTheme(value);

    try {
      window.localStorage.setItem("bynox-theme", value);
    } catch {
      // The theme remains usable if browser storage is unavailable.
    }
  }

  return (
    <header className="site-header">
      <div className="site-shell header-content">
        <Link className="brand" href="/" aria-label="Bynox home">
          Bynox
        </Link>
        <div className="header-controls">
          <a className="header-link" href="#site-purpose-title">About this site</a>
          <label className="theme-control">
            <span>Theme</span>
            <select
              ref={themeSelect}
              defaultValue="system"
              aria-label="Color theme"
              onChange={(event) => handleThemeChange(event.target.value as ThemePreference)}
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
        </div>
      </div>
    </header>
  );
}
