import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../../const.ts';
import {Offers} from '../../types/offer.ts';
import {
  fetchFavoriteOffersAction,
  logoutAction,
  toggleFavoriteStatusAction,
} from '../api-actions.ts';

type FavoritesData = {
  favorites: Offers;
  isFavoritesDataLoading: boolean;
};

const initialState: FavoritesData = {
  favorites: [],
  isFavoritesDataLoading: false,
};

export const favoritesData = createSlice({
  name: NameSpace.Favorites,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchFavoriteOffersAction.pending, (state) => {
        state.isFavoritesDataLoading = true;
      })
      .addCase(fetchFavoriteOffersAction.fulfilled, (state, action) => {
        state.favorites = action.payload;
        state.isFavoritesDataLoading = false;
      })
      .addCase(fetchFavoriteOffersAction.rejected, (state) => {
        state.isFavoritesDataLoading = false;
      })
      .addCase(toggleFavoriteStatusAction.fulfilled, (state, action) => {
        const updatedOffer = action.payload;

        if (updatedOffer.isFavorite) {
          const existingIndex = state.favorites.findIndex((offer) => offer.id === updatedOffer.id);
          if (existingIndex === -1) {
            state.favorites.push(updatedOffer);
          } else {
            state.favorites[existingIndex] = updatedOffer;
          }
        } else {
          state.favorites = state.favorites.filter((offer) => offer.id !== updatedOffer.id);
        }
      })
      .addCase(logoutAction.fulfilled, (state) => {
        state.favorites = [];
      });
  },
});
