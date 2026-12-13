"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ThemePreference = "system" | "light" | "dark";

const navigationLinks = [
  { href: "/", label: "Home", page: true },
  { href: "/#site-purpose-title", label: "About this site", page: false },
] as const;

function applyTheme(theme: ThemePreference) {
  const root = document.documentElement;

  if (theme === "system") {
    root.removeAttribute("data-theme");
    return;
  }

  root.dataset.theme = theme;
}

function isThemePreference(value: string | null): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

export function SiteHeader() {
  const themeSelectRef = useRef<HTMLSelectElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem("bynox-theme");
      if (isThemePreference(storedTheme)) {
        if (themeSelectRef.current) themeSelectRef.current.value = storedTheme;
        applyTheme(storedTheme);
      }
    } catch {
      // The system preference remains active if browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function handleThemeChange(value: ThemePreference) {
    applyTheme(value);

    try {
      window.localStorage.setItem("bynox-theme", value);
    } catch {
      // The theme remains usable if browser storage is unavailable.
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-shell header-content">
        <Link className="brand" href="/" aria-label="Bynox home" onClick={closeMenu}>
          Bynox
        </Link>

        <div className="header-controls">
          <label className="theme-control">
            <span>Theme</span>
            <select
              ref={themeSelectRef}
              aria-label="Color theme"
              defaultValue="system"
              onChange={(event) => handleThemeChange(event.target.value as ThemePreference)}
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>

          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="menu-icon" aria-hidden="true" />
            ) : (
              <Menu className="menu-icon" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          id="primary-navigation"
          className="primary-nav"
          aria-label="Primary navigation"
          data-open={menuOpen}
        >
          {navigationLinks.map(({ href, label, page }) => (
            <Link
              key={href}
              className="nav-link"
              href={href}
              aria-current={page ? "page" : undefined}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
