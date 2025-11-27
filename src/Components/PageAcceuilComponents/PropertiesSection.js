import React, { forwardRef } from 'react';
import { useSelector } from 'react-redux';
import PropertyCard from './PropertyCard';

const PropertiesSection = forwardRef((props, ref) => {
  const properties = useSelector(state => state.properties);

  return (
    <div ref={ref} className="properties-section">
      <div className="section-header">
        <strong><h2 style={{color: "#c9a961" , fontSize:"50px"}}>Propriétés en Vedette</h2></strong>
        <p>Découvrez nos meilleures propriétés disponibles</p>
      </div>
      <div className="properties-grid">
        {properties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
});

export default PropertiesSection;