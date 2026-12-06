import {createReducer} from '@reduxjs/toolkit';
import {
  changeCity,
  fillOffers,
  requireAuthorization,
  setOffersDataLoadingStatus,
  setUser,
} from './action.ts';
import {AuthorizationStatus, DEFAULT_CITY} from '../const.ts';
import {CityName, Offers} from '../types/offer.ts';
import {AuthorizationStatusType, UserData} from '../types/auth.ts';

type InitialState = {
  city: CityName;
  offers: Offers;
  isOffersDataLoading: boolean;
  authorizationStatus: AuthorizationStatusType;
  user: UserData | null;
};

const initialState: InitialState = {
  city: DEFAULT_CITY,
  offers: [],
  isOffersDataLoading: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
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
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUser, (state, action) => {
      state.user = action.payload;
    });
});

export {reducer};
