import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Work from "./Work";

describe("Work", () => {
  it("renders projects count", () => {
    render(<Work />);
    
    expect(screen.getByText(/004 systems shipped/i)).toBeInTheDocument();
  });

  it("renders StayID project", () => {
    render(<Work />);
    
    expect(screen.getByText("StayID")).toBeInTheDocument();
    expect(screen.getByText(/One identity, every stay/i)).toBeInTheDocument();
  });

  it("renders StayID screenshots tabs", () => {
    render(<Work />);
    
    expect(screen.getByRole("button", { name: "Landing" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Admin" })).toBeInTheDocument();
  });

  it("renders other projects", () => {
    render(<Work />);
    
    expect(screen.getByText("MediScan")).toBeInTheDocument();
    expect(screen.getByText("TruthLens")).toBeInTheDocument();
    expect(screen.getByText("Zenith-Collab")).toBeInTheDocument();
  });

  it("renders project categories", () => {
    render(<Work />);
    
    expect(screen.getByText(/Healthcare · OCR/i)).toBeInTheDocument();
    expect(screen.getByText(/AI · Misinformation/i)).toBeInTheDocument();
    expect(screen.getByText("Real-time")).toBeInTheDocument();
  });
});
