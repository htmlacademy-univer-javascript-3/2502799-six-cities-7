import {createSelector} from '@reduxjs/toolkit';
import {NameSpace} from '../../const.ts';
import {Offers} from '../../types/offer.ts';
import {State} from '../../types/state.ts';

export const getFavoriteOffers = (state: State): Offers =>
  state[NameSpace.Favorites].favorites;

export const getFavoritesDataLoadingStatus = (state: State): boolean =>
  state[NameSpace.Favorites].isFavoritesDataLoading;

export const getFavoriteOffersCount = createSelector(
  [getFavoriteOffers],
  (favoriteOffers) => favoriteOffers.length
);
