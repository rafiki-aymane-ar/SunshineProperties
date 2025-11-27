// App.js
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import PageAcceuil from './pages/PageAcceuil';

const App = () => {
  return (
    <Provider store={store}>
      <PageAcceuil />
    </Provider>
  );
};

export default App;