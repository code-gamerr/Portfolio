import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "./Hero";

describe("Hero", () => {
  it("renders hero content", () => {
    render(<Hero />);
    
    expect(screen.getAllByText(/cs @ bits pilani/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/Making renting in India/i)).toBeInTheDocument();
    expect(screen.getAllByText(/CS @ BITS Pilani/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/StayID/i)[0]).toBeInTheDocument();
  });

  it("renders CTA buttons", () => {
    render(<Hero />);
    
    expect(screen.getByRole("link", { name: /See the work/i })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Résumé/i })).toHaveLength(2);
  });

  it("renders quick links", () => {
    render(<Hero />);
    
    expect(screen.getByRole("link", { name: /Email/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHub/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toBeInTheDocument();
  });

  it("renders rotating text container", () => {
    render(<Hero />);
    
    expect(screen.getByText(/Now — first year at BITS, heads-down on StayID/i)).toBeInTheDocument();
  });
});
