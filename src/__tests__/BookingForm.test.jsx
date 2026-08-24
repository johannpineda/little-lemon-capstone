import "@testing-library/jest-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import BookingForm from "../components/BookingForm.jsx";

describe("BookingForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders accessible form labels", () => {
    render(<BookingForm onSubmit={() => {}} />);

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  it("shows validation errors when submitted without date and time", () => {
    render(<BookingForm onSubmit={() => {}} />);

    fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));

    expect(screen.getByText(/please choose a reservation date/i)).toBeInTheDocument();
    expect(screen.getByText(/please choose an available time/i)).toBeInTheDocument();
  });
});