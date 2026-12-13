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
});
