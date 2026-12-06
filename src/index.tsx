import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux';
import App from './App.tsx';
import {offers} from './mocks/offers.ts';
import {reviews} from './mocks/reviews.ts';
import {store} from './store/index.ts';
import {fillOffers} from './store/action.ts';

store.dispatch(fillOffers(offers));

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App reviews={reviews} />
    </Provider>
  </React.StrictMode>
);
