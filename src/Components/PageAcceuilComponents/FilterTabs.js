import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../../store/actions';
import { FILTER_TYPES } from '../../store/constants';
import Button from './Button';

const FilterTabs = () => {
  const dispatch = useDispatch();
  const filterType = useSelector(state => state.filterType);

  return (
    <div className="filter-tabs">
      <Button 
        className={filterType === FILTER_TYPES.BUY ? 'active' : ''}
        onClick={() => dispatch(setFilter(FILTER_TYPES.BUY))}
      >
        Achat
      </Button>
      <Button 
        className={filterType === FILTER_TYPES.RENT ? 'active' : ''}
        onClick={() => dispatch(setFilter(FILTER_TYPES.RENT))}
      >
        Location
      </Button>
    </div>
  );
};

export default FilterTabs;