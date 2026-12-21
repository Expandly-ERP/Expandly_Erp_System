import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "../../test/render";
import HomePage from "./HomePage";

describe("HomePage", () => {
  it("shows the dashboard link once a logged-in session loads (mock services)", async () => {
    renderWithProviders(<HomePage />);
    expect(
      await screen.findByRole("link", { name: "Open dashboard" }),
    ).toBeInTheDocument();
  });
});
