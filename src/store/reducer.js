import { ACTIONS, FILTER_TYPES } from './constants';

const initialState = {
  filterType: FILTER_TYPES.BUY,
  location: 'Paseo del Mar, Málaga, Espagne',
  priceRange: '15 000 $ - 65 000 $',
  properties: [
    {
      id: 1,
      title: 'Villa Moderne Luxueuse',
      location: 'Málaga, Espagne',
      price: '850 000 $',
      beds: 4,
      baths: 3,
      area: '350m²',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80'
    },
    {
      id: 2,
      title: 'Appartement Centre Ville',
      location: 'Madrid, Espagne',
      price: '420 000 $',
      beds: 3,
      baths: 2,
      area: '180m²',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'
    },
    {
      id: 3,
      title: 'Maison Contemporaine',
      location: 'Barcelone, Espagne',
      price: '1 200 000 $',
      beds: 5,
      baths: 4,
      area: '420m²',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'
    },
  ]
};

export const propertyReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTIONS.SET_FILTER:
      return { ...state, filterType: action.payload };
    case ACTIONS.SET_LOCATION:
      return { ...state, location: action.payload };
    case ACTIONS.SET_PRICE_RANGE:
      return { ...state, priceRange: action.payload };
    default:
      return state;
  }
};