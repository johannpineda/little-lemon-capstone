import BookingForm from "../components/BookingForm.jsx";

export default function BookingPage() {
  const handleBooking = (booking) => {
    // Replace this with the real reservation API in production.
    console.info("Booking submitted:", booking);
  };

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Little Lemon Chicago</p>
          <h1>Reserve a table</h1>
          <p>
            Plan your next dinner with fresh Mediterranean food,
            friendly service, and a table waiting for you.
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">🍋</div>
      </section>

      <section className="booking-section" id="booking" aria-labelledby="booking-title">
        <div className="booking-copy">
          <p className="eyebrow">Book online</p>
          <h2 id="booking-title">Find your table</h2>
          <p>
            Choose your date, preferred time, party size, and occasion.
            Required fields are validated before the reservation is confirmed.
          </p>
        </div>
        <BookingForm onSubmit={handleBooking} />
      </section>
    </>
  );
}