import { useMemo, useState } from "react";
import { getAvailableTimes, validateBooking } from "../utils/bookingValidation.js";

const initialValues = {
  date: "",
  time: "",
  guests: 2,
  occasion: "Birthday"
};

export default function BookingForm({ onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const availableTimes = useMemo(
    () => getAvailableTimes(values.date),
    [values.date]
  );

  const update = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear a field error as the user corrects it.
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validateBooking(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSubmit(values);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="confirmation" role="status" aria-live="polite">
        <h2>Reservation confirmed</h2>
        <p>
          Your table is booked for <strong>{values.date}</strong> at{" "}
          <strong>{values.time}</strong> for <strong>{values.guests}</strong>{" "}
          {Number(values.guests) === 1 ? "guest" : "guests"}.
        </p>
        <button type="button" onClick={() => setSubmitted(false)}>
          Make another reservation
        </button>
      </section>
    );
  }

  return (
    <form className="booking-form" onSubmit={submit} noValidate>
      <div className="form-field">
        <label htmlFor="res-date">Choose date</label>
        <input
          id="res-date"
          name="date"
          type="date"
          value={values.date}
          onChange={update}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "date-error" : undefined}
        />
        {errors.date && <p id="date-error" className="error">{errors.date}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          name="time"
          value={values.time}
          onChange={update}
          disabled={!values.date}
          aria-invalid={Boolean(errors.time)}
          aria-describedby={errors.time ? "time-error" : undefined}
        >
          <option value="">Select a time</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
        {errors.time && <p id="time-error" className="error">{errors.time}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="guests">Number of guests</label>
        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={values.guests}
          onChange={update}
          aria-invalid={Boolean(errors.guests)}
          aria-describedby={errors.guests ? "guests-error" : undefined}
        />
        {errors.guests && <p id="guests-error" className="error">{errors.guests}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={values.occasion}
          onChange={update}
        >
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Business Dinner</option>
          <option>Other</option>
        </select>
      </div>

      <button className="primary-button" type="submit">
        Make Your Reservation
      </button>
    </form>
  );
}