import React from 'react';
import Button from './Button';
import SearchBox from './SearchBox';

const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-label">IMMOBILIER</span>
          <h1 className="hero-title">
            Découvrez Votre Futur :<br />
            Trouvez la Propriété Idéale
          </h1>
          <p className="hero-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec commodo, 
            felis sed elementum ultrices, tortor urna molestie metus.
          </p>
          <Button className="explore-btn">
            Explorer Maintenant →
          </Button>

          <SearchBox />
        </div>

        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" alt="Maison Moderne" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;