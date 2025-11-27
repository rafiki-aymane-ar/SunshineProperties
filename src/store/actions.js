import { ACTIONS } from './constants';

export const setFilter = (filterType) => ({ type: ACTIONS.SET_FILTER, payload: filterType });
export const setLocation = (location) => ({ type: ACTIONS.SET_LOCATION, payload: location });
export const setPriceRange = (range) => ({ type: ACTIONS.SET_PRICE_RANGE, payload: range });