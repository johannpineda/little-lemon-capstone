import { describe, expect, it } from "vitest";
import { getAvailableTimes, validateBooking } from "../utils/bookingValidation.js";

describe("booking validation", () => {
  it("returns errors for missing required values", () => {
    const errors = validateBooking({
      date: "",
      time: "",
      guests: 0,
      occasion: ""
    });

    expect(errors.date).toBeTruthy();
    expect(errors.time).toBeTruthy();
    expect(errors.guests).toBeTruthy();
    expect(errors.occasion).toBeTruthy();
  });

  it("accepts a valid booking", () => {
    const errors = validateBooking({
      date: "2026-08-28",
      time: "19:00",
      guests: 2,
      occasion: "Birthday"
    });

    expect(errors).toEqual({});
  });

  it("returns times only after a date is selected", () => {
    expect(getAvailableTimes("")).toEqual([]);
    expect(getAvailableTimes("2026-08-28")).toContain("19:00");
  });
});