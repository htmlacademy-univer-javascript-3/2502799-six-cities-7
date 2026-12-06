import {createReducer} from '@reduxjs/toolkit';
import {
  addReview,
  changeCity,
  fillOffers,
  requireAuthorization,
  setCurrentOffer,
  setNearbyOffers,
  setOfferDataLoadingStatus,
  setOfferNotFoundStatus,
  setOffersDataLoadingStatus,
  setReviewPostingStatus,
  setReviews,
  setUser,
} from './action.ts';
import {AuthorizationStatus, DEFAULT_CITY} from '../const.ts';
import {CityName, Offer, Offers} from '../types/offer.ts';
import {AuthorizationStatusType, UserData} from '../types/auth.ts';
import {Reviews} from '../types/review.ts';

type InitialState = {
  city: CityName;
  offers: Offers;
  isOffersDataLoading: boolean;
  authorizationStatus: AuthorizationStatusType;
  user: UserData | null;
  currentOffer: Offer | null;
  nearbyOffers: Offers;
  reviews: Reviews;
  isOfferDataLoading: boolean;
  isOfferNotFound: boolean;
  isReviewPosting: boolean;
};

const initialState: InitialState = {
  city: DEFAULT_CITY,
  offers: [],
  isOffersDataLoading: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
  currentOffer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferDataLoading: false,
  isOfferNotFound: false,
  isReviewPosting: false,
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
    })
    .addCase(setCurrentOffer, (state, action) => {
      state.currentOffer = action.payload;
    })
    .addCase(setNearbyOffers, (state, action) => {
      state.nearbyOffers = action.payload;
    })
    .addCase(setReviews, (state, action) => {
      state.reviews = action.payload;
    })
    .addCase(addReview, (state, action) => {
      state.reviews.push(action.payload);
    })
    .addCase(setOfferDataLoadingStatus, (state, action) => {
      state.isOfferDataLoading = action.payload;
    })
    .addCase(setOfferNotFoundStatus, (state, action) => {
      state.isOfferNotFound = action.payload;
    })
    .addCase(setReviewPostingStatus, (state, action) => {
      state.isReviewPosting = action.payload;
    });
});

export {reducer};
