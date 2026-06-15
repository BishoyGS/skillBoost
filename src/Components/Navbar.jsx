import React from 'react';
import '../Styles/Navbar.css';

const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
            SkillBoost
          </a>
        </div>
        
        <ul className="navbar-links">
          <li>
            <a 
              href="#contact" 
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              aria-label="تواصل معنا"
            >
              تواصل معنا
            </a>
          </li>
          
          <li>
            <a 
              href="#courses" 
              onClick={(e) => { e.preventDefault(); scrollToSection('courses'); }}
              aria-label="الكورسات"
            >
              الكورسات
            </a>
          </li>
          <li>
            <a 
              href="#hero" 
              onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
              aria-label="الرئيسية"
            >
              الرئيسية
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;