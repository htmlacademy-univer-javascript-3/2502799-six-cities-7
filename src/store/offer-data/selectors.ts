import {createSelector} from '@reduxjs/toolkit';
import {NameSpace} from '../../const.ts';
import {Offer, Offers} from '../../types/offer.ts';
import {Reviews} from '../../types/review.ts';
import {State} from '../../types/state.ts';

const MAX_NEAR_PLACES_COUNT = 3;
const MAX_REVIEWS_COUNT = 10;

export const getCurrentOffer = (state: State): Offer | null =>
  state[NameSpace.Offer].currentOffer;

export const getNearbyOffers = (state: State): Offers =>
  state[NameSpace.Offer].nearbyOffers;

export const getReviews = (state: State): Reviews =>
  state[NameSpace.Offer].reviews;

export const getOfferDataLoadingStatus = (state: State): boolean =>
  state[NameSpace.Offer].isOfferDataLoading;

export const getOfferNotFoundStatus = (state: State): boolean =>
  state[NameSpace.Offer].isOfferNotFound;

export const getReviewPostingStatus = (state: State): boolean =>
  state[NameSpace.Offer].isReviewPosting;

export const getLimitedNearbyOffers = createSelector(
  [getNearbyOffers],
  (nearbyOffers) => nearbyOffers.slice(0, MAX_NEAR_PLACES_COUNT)
);

export const getSortedReviews = createSelector(
  [getReviews],
  (reviews) =>
    [...reviews]
      .sort((firstReview, secondReview) => new Date(secondReview.date).getTime() - new Date(firstReview.date).getTime())
      .slice(0, MAX_REVIEWS_COUNT)
);
