import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Add background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <NavLink to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-text">Tayyaba</span>
          <span className="logo-text-accent">Rehan</span>
          <span className="logo-dot">.</span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="navbar-desktop">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              {link.name}
              <span className="link-underline" />
            </NavLink>
          ))}
          
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`mobile-menu-btn ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isOpen ? 'mobile-menu-open' : ''}`}>
        <div className="mobile-menu-content">
          <nav className="mobile-nav">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => setIsOpen(false)}
              >
                <span className="mobile-link-number">0{index + 1}</span>
                {link.name}
              </NavLink>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-cta"
              style={{ animationDelay: `${navLinks.length * 0.05}s` }}
            >
              Download Resume
            </a>
          </nav>

          {/* Mobile Menu Footer */}
          <div className="mobile-menu-footer">
            <p className="mobile-footer-text">Let's connect</p>
            <div className="mobile-social">
              <a href="https://github.com/tayyabamansoori" target="_blank" rel="noopener noreferrer">GH</a>
              <a href="https://www.linkedin.com/in/tayyaba-rehan/" target="_blank" rel="noopener noreferrer">LI</a>
              <a href="mailto:tayyabarehanmansoori0099@gmail.com">EM</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;