import Header from "./components/Header.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <BookingPage />
      </main>
      <Footer />
    </>
  );
}