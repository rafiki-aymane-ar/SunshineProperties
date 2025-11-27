// Components/PageAcceuilComponents/Navigation.jsx
import React from 'react';
import Button from './Button';

const Navigation = ({ onLoginClick, onScrollToProperties, onScrollToTop }) => {
  return (
    <nav className="navigation">
      <div className="logo">
        <div className="logo-icon">🏢</div>
        <span>SUNSHINE PROPERTIES</span>
      </div>
      <ul className="nav-links">
        <li>
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              onScrollToTop();
            }}
            className="nav-link"
          >
            Accueil
          </a>
        </li>
        <li>
          <a 
            href="#properties" 
            onClick={(e) => {
              e.preventDefault();
              onScrollToProperties();
            }}
            className="nav-link"
          >
            Propriétés
          </a>
        </li>
        <li><a href="#buyers" className="nav-link">Acheteurs</a></li>
        <li><a href="#news" className="nav-link">Actualités</a></li>
        <li><a href="#contact" className="nav-link">Contact</a></li>
      </ul>
      <Button className="contact-btn" onClick={onLoginClick}>
        Se connecter
      </Button>
    </nav>
  );
};

export default Navigation;