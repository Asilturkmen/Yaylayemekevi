import About from './components/About';
import Footer from './components/Footer';
import Garden from './components/Garden';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import { t } from './i18n';

const App = () => (
  <>
    <a className="skip" href="#menu">
      {t.nav.skip}
    </a>
    <Header />
    <main>
      <Hero />
      <Menu />
      <Garden />
      <About />
    </main>
    <Footer />
  </>
);

export default App;
