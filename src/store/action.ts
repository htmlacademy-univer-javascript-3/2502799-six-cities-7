import {createAction} from '@reduxjs/toolkit';
import {CityName, Offer, Offers} from '../types/offer.ts';
import {AuthorizationStatusType, UserData} from '../types/auth.ts';
import {Review, Reviews} from '../types/review.ts';

export const changeCity = createAction<CityName>('offers/changeCity');

export const fillOffers = createAction<Offers>('offers/fillOffers');

export const setOffersDataLoadingStatus = createAction<boolean>('offers/setOffersDataLoadingStatus');

export const requireAuthorization = createAction<AuthorizationStatusType>('user/requireAuthorization');

export const setUser = createAction<UserData | null>('user/setUser');

export const setCurrentOffer = createAction<Offer | null>('offer/setCurrentOffer');

export const setNearbyOffers = createAction<Offers>('offer/setNearbyOffers');

export const setReviews = createAction<Reviews>('offer/setReviews');

export const addReview = createAction<Review>('offer/addReview');

export const setOfferDataLoadingStatus = createAction<boolean>('offer/setOfferDataLoadingStatus');

export const setOfferNotFoundStatus = createAction<boolean>('offer/setOfferNotFoundStatus');

export const setReviewPostingStatus = createAction<boolean>('offer/setReviewPostingStatus');
