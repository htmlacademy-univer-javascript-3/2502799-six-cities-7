import {createReducer} from '@reduxjs/toolkit';
import {changeCity, fillOffers} from './action.ts';
import {DEFAULT_CITY} from '../const.ts';
import {CityName, Offers} from '../types/offer.ts';

type InitialState = {
  city: CityName;
  offers: Offers;
};

const initialState: InitialState = {
  city: DEFAULT_CITY,
  offers: [],
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(fillOffers, (state, action) => {
      state.offers = action.payload;
    });
});

export {reducer};
