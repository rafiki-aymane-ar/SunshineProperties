import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setLocation, setPriceRange } from '../../store/actions';
import FilterTabs from './FilterTabs';
import Input from './Input';
import Button from './Button';

const SearchBox = () => {
  const dispatch = useDispatch();
  const { location, priceRange } = useSelector(state => state);

  return (
    <div className="search-box">
      <FilterTabs />
      
      <div className="search-inputs">
        <Input 
          label="Localisation"
          value={location}
          onChange={(e) => dispatch(setLocation(e.target.value))}
        />
        <Input 
          label="Prix"
          value={priceRange}
          onChange={(e) => dispatch(setPriceRange(e.target.value))}
        />
        <Button className="search-btn">🔍</Button>
      </div>
    </div>
  );
};

export default SearchBox;