import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');
  const navigate = useNavigate();
  const location = useLocation();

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
    <header className={`header ${scrolled ? 'header-scrolled glass' : ''}`}>
      <div className="header-container">
        <div 
          className="logo" 
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              navigate('/');
            }
          }}
          style={{ cursor: 'pointer', textDecoration: 'none' }}
        >
          <span className="logo-text-styled" style={{ fontWeight: 800, fontSize: '1.8rem', letterSpacing: '-0.5px' }}>
            <span style={{ color: 'var(--logo-dp)', transition: 'color 0.3s ease' }}>DP</span>
            <span style={{ color: 'var(--logo-lab)', transition: 'color 0.3s ease' }}>Lab</span>
          </span>
        </div>
        <nav className="gnb">
          <Link to="/company" className="nav-link" style={{textDecoration: 'none'}}>Company</Link>
          <button onClick={() => handleScrollTo('business')} className="nav-link" style={{background: 'none', border: 'none', cursor: 'pointer'}}>Business</button>
          <Link to="/solution" className="nav-link highlight-link">
            <span className="text-gradient">KNOWLEARN</span>
          </Link>
          <button onClick={() => handleScrollTo('contact')} className="nav-link" style={{background: 'none', border: 'none', cursor: 'pointer'}}>Contact</button>
          
          <button 
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')} 
            className="nav-link" 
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
