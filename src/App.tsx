import About from './components/About';
import Closing from './components/Closing';
import Footer from './components/Footer';
import Garden from './components/Garden';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import { t } from './i18n';

const App = () => (
  <>
    <a className="skip" href="#hakkimizda">
      {t.nav.skip}
    </a>
    <Header />
    <main>
      <Hero />
      <About />
      <Menu />
      <Garden />
      <Closing />
    </main>
    <Footer />
  </>
);

export default App;
