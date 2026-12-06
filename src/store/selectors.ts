import {createSelector} from '@reduxjs/toolkit';
import {State} from '../types/state.ts';
import {CityName, Offers} from '../types/offer.ts';

export const getCity = (state: State): CityName => state.city;

export const getOffers = (state: State): Offers => state.offers;

export const getOffersDataLoadingStatus = (state: State): boolean => state.isOffersDataLoading;

export const getOffersByCity = createSelector(
  [getOffers, getCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city)
);
