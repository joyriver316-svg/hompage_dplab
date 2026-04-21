import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Close mobile menu on route change
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <header className={`header ${scrolled ? 'header-scrolled glass' : ''} ${mobileOpen ? 'header-mobile-open' : ''}`}>
      <div className="header-container">
        <div
          className="logo"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              navigate('/');
            }
            setMobileOpen(false);
          }}
          style={{ cursor: 'pointer', textDecoration: 'none' }}
        >
          <span className="logo-text-styled" style={{ fontWeight: 800, fontSize: '1.8rem', letterSpacing: '-0.5px' }}>
            <span style={{ color: 'var(--logo-dp)', transition: 'color 0.3s ease' }}>DP</span>
            <span style={{ color: 'var(--logo-lab)', transition: 'color 0.3s ease' }}>Lab</span>
          </span>
        </div>

        <button
          className="hamburger-btn"
          onClick={() => setMobileOpen(prev => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`gnb ${mobileOpen ? 'gnb--open' : ''}`}>
          <Link to="/company" className="nav-link" style={{textDecoration: 'none'}} onClick={() => setMobileOpen(false)}>Company</Link>
          <button onClick={() => { handleScrollTo('business'); setMobileOpen(false); }} className="nav-link" style={{background: 'none', border: 'none', cursor: 'pointer'}}>Business</button>
          <Link to="/solution" className="nav-link highlight-link" onClick={() => setMobileOpen(false)}>
            <span className="text-gradient">KNOWLEARN</span>
          </Link>
          <button onClick={() => { handleScrollTo('contact'); setMobileOpen(false); }} className="nav-link" style={{background: 'none', border: 'none', cursor: 'pointer'}}>Contact</button>

          <button
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            className="nav-link theme-toggle-btn"
            style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)', display: 'flex', alignItems: 'center', marginLeft: '10px'}}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
