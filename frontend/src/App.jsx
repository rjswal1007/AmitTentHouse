import { useState } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import About from "./sections/About.jsx";
import Booking from "./sections/Booking.jsx";
import Contact from "./sections/Contact.jsx";
import Gallery from "./sections/Gallery.jsx";
import Home from "./sections/Home.jsx";
import Services from "./sections/Services.jsx";
import { contactInfo, navLinks } from "./data/siteData.js";
import { submitForm } from "./utils/forms.js";

export default function App() {
  const [bookingStatus, setBookingStatus] = useState("");
  const [contactStatus, setContactStatus] = useState("");

  return (
    <>
      <Header navLinks={navLinks} contactInfo={contactInfo} />
      <main>
        <Home />
        <About />
        <Services />
        <Gallery />
        <Booking
          contactInfo={contactInfo}
          status={bookingStatus}
          onSubmit={(event) => submitForm(event, "/api/bookings", setBookingStatus)}
        />
        <Contact
          contactInfo={contactInfo}
          status={contactStatus}
          onSubmit={(event) => submitForm(event, "/api/contact", setContactStatus)}
        />
      </main>
      <Footer navLinks={navLinks} contactInfo={contactInfo} />
    </>
  );
}
