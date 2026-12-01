import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import About from "./About";

describe("About", () => {
  it("renders about headline", () => {
    render(<About />);
    
    expect(screen.getByText(/Founder · full-stack builder · CS @ BITS Pilani/i)).toBeInTheDocument();
  });

  it("renders availability status", () => {
    render(<About />);
    
    expect(screen.getByText(/available for 2026 — internships & collabs/i)).toBeInTheDocument();
  });

  it("renders bio", () => {
    render(<About />);
    
    expect(screen.getByText(/I ship products that solve/i)).toBeInTheDocument();
    expect(screen.getByText(/real problems/i)).toBeInTheDocument();
  });

  it("renders flagship product section", () => {
    render(<About />);
    
    expect(screen.getAllByText("StayID")[0]).toBeInTheDocument();
    expect(screen.getByText(/founder · beta/i)).toBeInTheDocument();
  });

  it("renders education", () => {
    render(<About />);
    
    expect(screen.getAllByText("BITS Pilani")[0]).toBeInTheDocument();
    expect(screen.getByText(/B.Sc. Computer Science/i)).toBeInTheDocument();
    expect(screen.getByText("2025 – 2028")).toBeInTheDocument();
  });

  it("renders experience roles", () => {
    render(<About />);
    
    expect(screen.getByText("CS Student")).toBeInTheDocument();
    expect(screen.getByText("DevRel")).toBeInTheDocument();
    expect(screen.getByText("Devnovate")).toBeInTheDocument();
  });

  it("renders quick links", () => {
    render(<About />);
    
    expect(screen.getAllByText(/Résumé/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/Book a call/i)).toBeInTheDocument();
    expect(screen.getByText(/Email/i)).toBeInTheDocument();
    expect(screen.getByText(/LinkedIn/i)).toBeInTheDocument();
  });

  it("renders core stack", () => {
    render(<About />);
    
    expect(screen.getAllByText("React")[0]).toBeInTheDocument();
    expect(screen.getAllByText("TypeScript")[0]).toBeInTheDocument();
    expect(screen.getAllByText("NestJS")[0]).toBeInTheDocument();
    expect(screen.getAllByText("PostgreSQL")[0]).toBeInTheDocument();
  });

  it("renders achievements", () => {
    render(<About />);
    
    expect(screen.getByText("Hack4Health")).toBeInTheDocument();
    expect(screen.getByText(/Finalist · IIIT Delhi/i)).toBeInTheDocument();
  });
});
