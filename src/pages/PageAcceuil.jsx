// PageAcceuil.jsx
import React, { useState, useRef } from 'react';
import Navigation from '../Components/PageAcceuilComponents/Navigation';
import HeroSection from '../Components/PageAcceuilComponents/HeroSection';
import PropertiesSection from '../Components/PageAcceuilComponents/PropertiesSection';
import LoginModal from '../Components/LoginComponents/LoginModal';
import '../styles/PageAcceuil.css';

const PageAcceuil = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const propertiesSectionRef = useRef(null);
  const heroSectionRef = useRef(null);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  // Scroll fluide vers les propriétés
  const scrollToProperties = () => {
    if (propertiesSectionRef.current) {
      const element = propertiesSectionRef.current;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - 80; // Ajustement pour la navbar

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Scroll fluide vers le haut (Accueil)
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="app">
      <Navigation 
        onLoginClick={openLoginModal} 
        onScrollToProperties={scrollToProperties}
        onScrollToTop={scrollToTop}
      />
      <div ref={heroSectionRef}>
        <HeroSection />
      </div>
      <PropertiesSection ref={propertiesSectionRef} />
      
      {isLoginModalOpen && (
        <LoginModal onClose={closeLoginModal} />
      )}
    </div>
  );
};

export default PageAcceuil;