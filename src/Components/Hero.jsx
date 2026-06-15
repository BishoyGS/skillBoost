import React from 'react';
import '../Styles/Hero.css';

const Hero = () => {
  const handleStartNow = () => {
    const coursesSection = document.getElementById('courses');
    if (coursesSection) {
      const navbarHeight = 70;
      const elementPosition = coursesSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            تعلم مهارات جديدة عبر الإنترنت
          </h1>
          <p className="hero-description">
           . ابدأ رحلتك التعليمية من أي مكان وفي أي وقت
          </p>
          <button 
            className="btn btn-primary hero-btn"
            onClick={handleStartNow}
            aria-label="ابدأ الآن"
          >
            ابدأ الآن
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;