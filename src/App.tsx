import { useState } from 'react';
import { t } from './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Gallery, { PhotoViewer, type Photo } from './components/Gallery';
import Reviews from './components/Reviews';
import Contact, { Reservation, VisitStrip } from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [booking, setBooking] = useState(false);
  const [photo, setPhoto] = useState<Photo | null>(null);
  const reserve = () => setBooking(true);

  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <Navbar reserve={reserve} />
      <main id="main">
        <div className="welcome">
          <Hero />
          <VisitStrip reserve={reserve} />
        </div>
        <Menu onOpen={setPhoto} />
        <About onOpen={setPhoto} />
        <Gallery onOpen={setPhoto} />
        <Reviews />
        <Contact reserve={reserve} />
      </main>
      <Footer />
      {photo && <PhotoViewer photo={photo} close={() => setPhoto(null)} />}
      {booking && <Reservation close={() => setBooking(false)} />}
    </>
  );
}
