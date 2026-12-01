import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders main sections", () => {
    render(<App />);
    
    expect(screen.getAllByText(/CS @ BITS Pilani/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/Making renting in India/i)).toBeInTheDocument();
  });

  it("renders navigation", () => {
    render(<App />);
    
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("renders work section", () => {
    render(<App />);
    
    const workSection = document.querySelector("#work");
    expect(workSection).toBeInTheDocument();
  });

  it("renders about section", () => {
    render(<App />);
    
    const aboutSection = document.querySelector("#about");
    expect(aboutSection).toBeInTheDocument();
  });

  it("renders contact section", () => {
    render(<App />);
    
    const contactSection = document.querySelector("#contact");
    expect(contactSection).toBeInTheDocument();
  });

  it("renders footer", () => {
    render(<App />);
    
    expect(screen.getByText("singharnav7763809@gmail.com")).toBeInTheDocument();
  });
});
