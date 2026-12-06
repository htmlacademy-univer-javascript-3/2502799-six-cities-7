import {createReducer} from '@reduxjs/toolkit';
import {changeCity, fillOffers, setOffersDataLoadingStatus} from './action.ts';
import {DEFAULT_CITY} from '../const.ts';
import {CityName, Offers} from '../types/offer.ts';

type InitialState = {
  city: CityName;
  offers: Offers;
  isOffersDataLoading: boolean;
};

const initialState: InitialState = {
  city: DEFAULT_CITY,
  offers: [],
  isOffersDataLoading: false,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(fillOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(setOffersDataLoadingStatus, (state, action) => {
      state.isOffersDataLoading = action.payload;
    });
});

export {reducer};
