import { useEffect, useState } from 'react';
import { LanguageProvider } from './LanguageContext';
import About from './pages/About';
import Timur from './pages/Timur';
import Services from './pages/Services';
import Products from './pages/Products';
import Location from './pages/Location';
import Contact from './pages/Contact';
import Footer from './pages/Footer';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setIsLoaded(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  const closeMenu = () => {
    // JS behavior will be added later (mobile menu)
  };

  return (
    <LanguageProvider>
      {/* LOADER */}
      <div className={`loader${isLoaded ? ' hidden' : ''}`} id="loader">
        <div className="loader-icon">🏪</div>
        <div className="loader-text">ढकाल ट्रेडर्स एण्ड सप्लायर्स</div>
        <div className="loader-subtext">Dhakal Traders &amp; Suppliers</div>
        <div className="loader-year">✦ Est. 2062 B.S. — Bagchaur, Salyan ✦</div>
        <div className="loader-bar">
          <div className="loader-fill"></div>
        </div>
      </div>

      {/* Nepal flag stripe */}
      <div className="flag-stripe"></div>

      {/* NAV */}
      <nav id="navbar">
        <div
          className="nav-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          role="button"
          tabIndex={0}
        >
          <span className="nav-logo-icon">🏪</span>
          <div>
            <span className="nav-brand" data-ne="ढकाल ट्रेडर्स" data-en="Dhakal Traders">
              ढकाल ट्रेडर्स
            </span>
            <span className="nav-logo-est">Since 2062 B.S.</span>
          </div>
        </div>

        <ul className="nav-center" id="navLinks">
          <li>
            <a href="#about" onClick={closeMenu} data-ne="परिचय" data-en="About">
              परिचय
            </a>
          </li>
          <li>
            <a href="#timur" onClick={closeMenu} data-ne="टिमुर" data-en="Timur">
              टिमुर
            </a>
          </li>
          <li>
            <a href="#services" onClick={closeMenu} data-ne="सेवा" data-en="Services">
              सेवा
            </a>
          </li>
          <li>
            <a href="#products" onClick={closeMenu} data-ne="उत्पादन" data-en="Products">
              उत्पादन
            </a>
          </li>
          <li>
            <a href="#location" onClick={closeMenu} data-ne="स्थान" data-en="Location">
              स्थान
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMenu} data-ne="सम्पर्क" data-en="Contact">
              सम्पर्क
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <div className="lang-toggle">
            <button className="lang-btn active" id="btnNe" onClick={() => (window as any).switchLang?.('ne')}>
              ने
            </button>
            <button className="lang-btn" id="btnEn" onClick={() => (window as any).switchLang?.('en')}>
              EN
            </button>
          </div>

          <a
            href="https://www.facebook.com/profile.php?id=61563117696366"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-fb"
            title="Facebook"
          >
            <svg viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          <button className="hamburger" id="hamburger" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-wave-divider">
          <svg
            viewBox="0 0 1920 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            style={{
              width: '100%',
              height: 120,
              display: 'block',
              position: 'absolute',
              bottom: 0,
              left: 0,
              zIndex: 2,
            }}
          >
            <path d="M0 60 Q 320 0 640 60 T 1280 60 T 1920 60 V120 H0Z" fill="white" />
          </svg>
        </div>

        <div className="hero-bg"></div>
        <div className="hero-pattern"></div>
        <div className="hero-red-accent"></div>
        <div className="hero-circle hc1"></div>
        <div className="hero-circle hc2"></div>
        <div className="hero-circle hc3"></div>
        <div className="hero-circle hc4"></div>

        <div
          className="hero-est"
          data-ne="✦ बि.सं. २०६२ देखि — दुई दशकको अनुभव ✦"
          data-en="✦ Since 2062 B.S. (2005 A.D.) — Two Decades of Trust ✦"
        >
          ✦ बि.सं. २०६२ देखि — दुई दशकको अनुभव ✦
        </div>
        <div className="hero-badge" data-ne="✦ बागचौर · सल्यान · नेपाल ✦" data-en="✦ Bagchaur · Salyan · Nepal ✦">
          ✦ बागचौर · सल्यान · नेपाल ✦
        </div>
        <h1
          className="hero-title"
          data-ne="ढकाल&nbsp;ट्रेडर्स<br/>एण्ड&nbsp;सप्लायर्स"
          data-en="Dhakal&nbsp;Traders<br/>&amp;&nbsp;Suppliers"
        >
          ढकाल&nbsp;ट्रेडर्स<br />
          एण्ड&nbsp;सप्लायर्स
        </h1>
        <p className="hero-en-title" data-ne="Dhakal Traders &amp; Suppliers" data-en="ढकाल ट्रेडर्स एण्ड सप्लायर्स">
          Dhakal Traders &amp; Suppliers
        </p>
        <div className="hero-line"></div>
        <p
          className="hero-tagline"
          data-ne="विभिन्न दैनिक उपभोग्य सामानहरू पाइन्छन् साथै विभिन्न जडीबुटी खरिद बिक्री गरिन्छ। बि.सं. २०६२ देखि स्थानीय किसान र ग्राहकहरूको भरोसाको साथी।"
          data-en="We offer various daily consumer goods and trade in various medicinal herbs. Your trusted partner for farmers and customers since 2062 B.S."
        >
          विभिन्न दैनिक उपभोग्य सामानहरू पाइन्छन् साथै विभिन्न जडीबुटी खरिद बिक्री गरिन्छ। बि.सं. २०६२ देखि स्थानीय किसान र ग्राहकहरूको भरोसाको साथी।
        </p>
        <div className="hero-btns">
          <a href="#products" className="btn-primary" data-ne="हाम्रा उत्पादनहरू हेर्नुहोस्" data-en="View Our Products">
            हाम्रा उत्पादनहरू हेर्नुहोस्
          </a>
          <a href="#contact" className="btn-outline" data-ne="कोटेशन प्राप्त गर्नुहोस्" data-en="Get a Quote">
            कोटेशन प्राप्त गर्नुहोस्
          </a>
        </div>
      </section>

      <About />
      <Timur />
      <Services />
      <Products />
      <Location />
      <Contact />
      <Footer />

      {/* BACK TO TOP */}
      <button
        className="back-top"
        id="backTop"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </LanguageProvider>
  );
}

export default App;
