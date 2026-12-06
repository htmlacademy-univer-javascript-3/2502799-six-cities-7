import {createSelector} from '@reduxjs/toolkit';
import {NameSpace} from '../../const.ts';
import {CityName, Offers} from '../../types/offer.ts';
import {State} from '../../types/state.ts';

export const getCity = (state: State): CityName => state[NameSpace.Offers].city;

export const getOffers = (state: State): Offers => state[NameSpace.Offers].offers;

export const getOffersDataLoadingStatus = (state: State): boolean =>
  state[NameSpace.Offers].isOffersDataLoading;

export const getOffersByCity = createSelector(
  [getOffers, getCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city)
);

export const getFavoriteOffers = createSelector(
  [getOffers],
  (offers) => offers.filter((offer) => offer.isFavorite)
);

export const getFavoriteOffersCount = createSelector(
  [getFavoriteOffers],
  (favoriteOffers) => favoriteOffers.length
);
