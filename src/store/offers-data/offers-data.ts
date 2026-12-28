import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {DEFAULT_CITY, NameSpace} from '../../const.ts';
import {CityName, Offers} from '../../types/offer.ts';
import {
  fetchOffersAction,
  logoutAction,
  toggleFavoriteStatusAction,
} from '../api-actions.ts';

type OffersData = {
  city: CityName;
  offers: Offers;
  isOffersDataLoading: boolean;
  hasError: boolean;
};

const initialState: OffersData = {
  city: DEFAULT_CITY,
  offers: [],
  isOffersDataLoading: false,
  hasError: false,
};

export const offersData = createSlice({
  name: NameSpace.Offers,
  initialState,
  reducers: {
    changeCity: (state, action: PayloadAction<CityName>) => {
      state.city = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchOffersAction.pending, (state) => {
        state.isOffersDataLoading = true;
        state.hasError = false;
      })
      .addCase(fetchOffersAction.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersDataLoading = false;
        state.hasError = false;
      })
      .addCase(fetchOffersAction.rejected, (state) => {
        state.isOffersDataLoading = false;
        state.hasError = true;
      })
      .addCase(toggleFavoriteStatusAction.fulfilled, (state, action) => {
        const updatedOffer = action.payload;
        const targetOffer = state.offers.find((offer) => offer.id === updatedOffer.id);
        if (targetOffer) {
          targetOffer.isFavorite = updatedOffer.isFavorite;
        }
      })
      .addCase(logoutAction.fulfilled, (state) => {
        state.offers.forEach((offer) => {
          offer.isFavorite = false;
        });
      });
  },
});

export const {changeCity} = offersData.actions;
