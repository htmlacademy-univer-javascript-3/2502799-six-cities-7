import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../../const.ts';
import {Offer, Offers} from '../../types/offer.ts';
import {Reviews} from '../../types/review.ts';
import {fetchOfferDataAction, postReviewAction} from '../api-actions.ts';

type OfferData = {
  currentOffer: Offer | null;
  nearbyOffers: Offers;
  reviews: Reviews;
  isOfferDataLoading: boolean;
  isOfferNotFound: boolean;
  isReviewPosting: boolean;
};

const initialState: OfferData = {
  currentOffer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferDataLoading: false,
  isOfferNotFound: false,
  isReviewPosting: false,
};

export const offerData = createSlice({
  name: NameSpace.Offer,
  initialState,
  reducers: {
    resetOfferData: (state) => {
      state.currentOffer = null;
      state.nearbyOffers = [];
      state.reviews = [];
      state.isOfferNotFound = false;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchOfferDataAction.pending, (state) => {
        state.isOfferDataLoading = true;
        state.isOfferNotFound = false;
      })
      .addCase(fetchOfferDataAction.fulfilled, (state, action) => {
        state.currentOffer = action.payload.offer;
        state.nearbyOffers = action.payload.nearbyOffers;
        state.reviews = action.payload.reviews;
        state.isOfferDataLoading = false;
      })
      .addCase(fetchOfferDataAction.rejected, (state) => {
        state.currentOffer = null;
        state.nearbyOffers = [];
        state.reviews = [];
        state.isOfferNotFound = true;
        state.isOfferDataLoading = false;
      })
      .addCase(postReviewAction.pending, (state) => {
        state.isReviewPosting = true;
      })
      .addCase(postReviewAction.fulfilled, (state, action) => {
        state.reviews.push(action.payload);
        state.isReviewPosting = false;
      })
      .addCase(postReviewAction.rejected, (state) => {
        state.isReviewPosting = false;
      });
  },
});

export const {resetOfferData} = offerData.actions;
