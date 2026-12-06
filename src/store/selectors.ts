import {createSelector} from '@reduxjs/toolkit';
import {State} from '../types/state.ts';
import {CityName, Offer, Offers} from '../types/offer.ts';
import {AuthorizationStatusType, UserData} from '../types/auth.ts';
import {Reviews} from '../types/review.ts';

export const getCity = (state: State): CityName => state.city;

export const getOffers = (state: State): Offers => state.offers;

export const getOffersDataLoadingStatus = (state: State): boolean => state.isOffersDataLoading;

export const getAuthorizationStatus = (state: State): AuthorizationStatusType => state.authorizationStatus;

export const getUser = (state: State): UserData | null => state.user;

export const getCurrentOffer = (state: State): Offer | null => state.currentOffer;

export const getNearbyOffers = (state: State): Offers => state.nearbyOffers;

export const getReviews = (state: State): Reviews => state.reviews;

export const getOfferDataLoadingStatus = (state: State): boolean => state.isOfferDataLoading;

export const getOfferNotFoundStatus = (state: State): boolean => state.isOfferNotFound;

export const getReviewPostingStatus = (state: State): boolean => state.isReviewPosting;

export const getOffersByCity = createSelector(
  [getOffers, getCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city)
);
