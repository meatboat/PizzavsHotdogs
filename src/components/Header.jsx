import { useState, useEffect } from 'react';
import './Header.css';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__container">
        <a href="/" className="header__logo">
          <span className="header__logo-pizza">🍕</span>
          <span className="header__logo-text">vs</span>
          <span className="header__logo-hotdog">🌭</span>
        </a>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <a href="#latest" className="header__link">Latest</a>
          <a href="#pizza" className="header__link header__link--pizza">Team Pizza</a>
          <a href="#hotdog" className="header__link header__link--hotdog">Team Hotdog</a>
          <a href="#about" className="header__link">About</a>
        </nav>

        <div className="header__actions">
          <button className="btn btn-outline header__subscribe">Subscribe</button>
          <button 
            className="header__menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
