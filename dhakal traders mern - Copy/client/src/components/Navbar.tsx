import React from 'react';
import { useLanguage } from '../LanguageContext';

const navLinks = [
  { href: '#about', ne: 'परिचय', en: 'About' },
  { href: '#timur', ne: 'टिमुर', en: 'Timur' },
  { href: '#services', ne: 'सेवा', en: 'Services' },
  { href: '#products', ne: 'उत्पादन', en: 'Products' },
  { href: '#location', ne: 'स्थान', en: 'Location' },
  { href: '#contact', ne: 'सम्पर्क', en: 'Contact' },
];

const Navbar: React.FC = () => {
  const { lang, setLang } = useLanguage();
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <span className="nav-logo-icon" role="img" aria-label="store">🏪</span>
        <span className="nav-brand" data-ne="ढकाल ट्रेडर्स" data-en="Dhakal Traders">
          {lang === 'ne' ? 'ढकाल ट्रेडर्स' : 'Dhakal Traders'}
        </span>
        <span className="nav-logo-est">Since 2062 B.S.</span>
      </div>
      <ul className="nav-center">
        {navLinks.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{lang === 'ne' ? l.ne : l.en}</a>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        <div className="lang-toggle">
          <button className={`lang-btn${lang === 'ne' ? ' active' : ''}`} onClick={() => setLang('ne')}>ने</button>
          <button className={`lang-btn${lang === 'en' ? ' active' : ''}`} onClick={() => setLang('en')}>EN</button>
        </div>
        <a href="https://www.facebook.com/profile.php?id=61563117696366" target="_blank" rel="noopener noreferrer" className="nav-fb" title="Facebook">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
