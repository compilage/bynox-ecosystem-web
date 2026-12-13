import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SiteHeader } from "./site-header";

describe("SiteHeader theme preference", () => {
  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("applies and persists a selected theme", () => {
    render(<SiteHeader />);

    fireEvent.change(screen.getByRole("combobox", { name: "Color theme" }), {
      target: { value: "dark" },
    });

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem("bynox-theme")).toBe("dark");
  });

  it("returns to the system color preference", () => {
    document.documentElement.dataset.theme = "dark";
    render(<SiteHeader />);

    fireEvent.change(screen.getByRole("combobox", { name: "Color theme" }), {
      target: { value: "system" },
    });

    expect(document.documentElement).not.toHaveAttribute("data-theme");
    expect(window.localStorage.getItem("bynox-theme")).toBe("system");
  });

  it("opens the mobile navigation and closes on Escape with focus restored", () => {
    render(<SiteHeader />);

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Primary navigation" })).toHaveAttribute(
      "data-open",
      "true",
    );

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(document.activeElement).toBe(menuButton);
  });

  it("closes the mobile navigation after choosing a destination", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    fireEvent.click(screen.getByRole("link", { name: "About this site" }));

    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
