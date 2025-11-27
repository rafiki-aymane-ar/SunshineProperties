import { createStore } from 'redux';
import { propertyReducer } from './reducer';

export const store = createStore(propertyReducer);