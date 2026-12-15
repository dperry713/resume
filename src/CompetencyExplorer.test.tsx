import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CompetencyExplorer from "./CompetencyExplorer";

describe("CompetencyExplorer", () => {
  it("shows a selected skill domain and updates it when a domain is selected", () => {
    render(<CompetencyExplorer />);

    expect(screen.getByRole("heading", { name: "Cybersecurity & risk" })).toBeInTheDocument();
    expect(screen.getByText("Access controls")).toBeInTheDocument();

    const engineeringButton = screen.getByRole("button", { name: "Software engineering" });
    fireEvent.click(engineeringButton);

    expect(engineeringButton).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "Software engineering" })).toBeInTheDocument();
    expect(screen.getByText("Distributed systems")).toBeInTheDocument();
    expect(screen.queryByText("Access controls")).not.toBeInTheDocument();
  });
});
