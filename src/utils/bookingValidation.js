export function validateBooking(values) {
  const errors = {};

  if (!values.date) errors.date = "Please choose a reservation date.";
  if (!values.time) errors.time = "Please choose an available time.";
  if (!values.guests || Number(values.guests) < 1 || Number(values.guests) > 10) {
    errors.guests = "Guests must be between 1 and 10.";
  }
  if (!values.occasion) errors.occasion = "Please select an occasion.";

  return errors;
}

export function getAvailableTimes(date) {
  if (!date) return [];
  return ["17:00", "18:00", "19:00", "20:00", "21:00"];
}