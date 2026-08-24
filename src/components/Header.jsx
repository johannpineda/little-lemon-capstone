export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Little Lemon home">
        <span className="brand-mark" aria-hidden="true">🍋</span>
        <span>
          <strong>Little Lemon</strong>
          <small>Chicago</small>
        </span>
      </a>

      <nav aria-label="Primary navigation">
        <a href="/">Home</a>
        <a href="#booking">Reservations</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}