import React from 'react';
import Button from './Button';

const PropertyCard = ({ property }) => {
  return (
    <div className="property-card">
      <div className="property-image">
        <img src={property.image} alt={property.title} />
        <span className="property-badge">En Vedette</span>
      </div>
      <div className="property-info">
        <h3>{property.title}</h3>
        <p className="property-location">📍 {property.location}</p>
        <div className="property-details">
          <span>🛏️ {property.beds} Chambres</span>
          <span>🚿 {property.baths} Salles de bain</span>
          <span>📏 {property.area}</span>
        </div>
        <div className="property-footer">
          <span className="property-price">{property.price}</span>
          <Button className="view-btn">Voir Détails</Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;