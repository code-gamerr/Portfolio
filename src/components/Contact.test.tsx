import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Contact from "./Contact";

describe("Contact", () => {
  it("renders contact headline", () => {
    render(<Contact />);
    
    expect(screen.getByText(/Let's build something/i)).toBeInTheDocument();
    expect(screen.getByText(/worth shipping./i)).toBeInTheDocument();
  });

  it("renders email address", () => {
    render(<Contact />);
    
    expect(screen.getByText("singharnav7763809@gmail.com")).toBeInTheDocument();
  });

  it("renders email hint", () => {
    render(<Contact />);
    
    expect(screen.getByText(/click once to copy · twice to open mail/i)).toBeInTheDocument();
  });

  it("renders contact bullets", () => {
    render(<Contact />);
    
    expect(screen.getByText(/● founder · stayid/i)).toBeInTheDocument();
    expect(screen.getByText(/● cs · bits pilani/i)).toBeInTheDocument();
    expect(screen.getByText(/● open for internships & collabs/i)).toBeInTheDocument();
  });

  it("renders social links", () => {
    render(<Contact />);
    
    const githubLinks = screen.getAllByRole("link", { name: /GitHub/i });
    expect(githubLinks.length).toBeGreaterThan(0);
    
    const linkedinLinks = screen.getAllByRole("link", { name: /LinkedIn/i });
    expect(linkedinLinks.length).toBeGreaterThan(0);
  });

  it("renders call booking link", () => {
    render(<Contact />);
    
    expect(screen.getByRole("link", { name: /Book a call/i })).toBeInTheDocument();
  });
});
