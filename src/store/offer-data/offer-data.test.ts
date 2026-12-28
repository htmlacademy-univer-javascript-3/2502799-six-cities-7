import {FavoriteStatus} from '../../const.ts';
import {makeFakeOffer, makeFakeReview} from '../../test-utils/mocks.ts';
import {
  fetchOfferDataAction,
  logoutAction,
  postReviewAction,
  toggleFavoriteStatusAction,
} from '../api-actions.ts';
import {offerData, resetOfferData} from './offer-data.ts';

describe('OfferData Slice', () => {
  const initialState = {
    currentOffer: null,
    nearbyOffers: [],
    reviews: [],
    isOfferDataLoading: false,
    isOfferNotFound: false,
    isReviewPosting: false,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};
    const result = offerData.reducer(initialState, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return default initial state with empty action and undefined state', () => {
    const emptyAction = {type: ''};
    const result = offerData.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should reset offer data with "resetOfferData" action', () => {
    const populatedState = {
      ...initialState,
      currentOffer: makeFakeOffer(),
      nearbyOffers: [makeFakeOffer()],
      reviews: [makeFakeReview()],
      isOfferNotFound: true,
    };

    const result = offerData.reducer(populatedState, resetOfferData());

    expect(result).toEqual(initialState);
  });

  it('should set loading flag and clear not-found flag with "fetchOfferDataAction.pending"', () => {
    const result = offerData.reducer(
      {...initialState, isOfferNotFound: true},
      fetchOfferDataAction.pending('', '1')
    );

    expect(result.isOfferDataLoading).toBe(true);
    expect(result.isOfferNotFound).toBe(false);
  });

  it('should save offer page data with "fetchOfferDataAction.fulfilled"', () => {
    const fakeOffer = makeFakeOffer();
    const fakeNearbyOffers = [makeFakeOffer()];
    const fakeReviews = [makeFakeReview()];

    const result = offerData.reducer(
      {...initialState, isOfferDataLoading: true},
      fetchOfferDataAction.fulfilled(
        {
          offer: fakeOffer,
          nearbyOffers: fakeNearbyOffers,
          reviews: fakeReviews,
        },
        '',
        fakeOffer.id
      )
    );

    expect(result.currentOffer).toEqual(fakeOffer);
    expect(result.nearbyOffers).toEqual(fakeNearbyOffers);
    expect(result.reviews).toEqual(fakeReviews);
    expect(result.isOfferDataLoading).toBe(false);
  });

  it('should clear data and set "isOfferNotFound" to "true" with "fetchOfferDataAction.rejected"', () => {
    const populatedState = {
      ...initialState,
      currentOffer: makeFakeOffer(),
      nearbyOffers: [makeFakeOffer()],
      reviews: [makeFakeReview()],
      isOfferDataLoading: true,
    };

    const result = offerData.reducer(
      populatedState,
      fetchOfferDataAction.rejected(null, '', 'missing-id')
    );

    expect(result.currentOffer).toBeNull();
    expect(result.nearbyOffers).toEqual([]);
    expect(result.reviews).toEqual([]);
    expect(result.isOfferNotFound).toBe(true);
    expect(result.isOfferDataLoading).toBe(false);
  });

  it('should set "isReviewPosting" to "true" with "postReviewAction.pending"', () => {
    const result = offerData.reducer(
      initialState,
      postReviewAction.pending('', {offerId: '1', comment: 'Nice stay', rating: 5})
    );

    expect(result.isReviewPosting).toBe(true);
  });

  it('should append review and reset "isReviewPosting" with "postReviewAction.fulfilled"', () => {
    const existingReview = makeFakeReview();
    const newReview = makeFakeReview();

    const result = offerData.reducer(
      {...initialState, reviews: [existingReview], isReviewPosting: true},
      postReviewAction.fulfilled(newReview, '', {offerId: '1', comment: newReview.comment, rating: newReview.rating})
    );

    expect(result.reviews).toEqual([existingReview, newReview]);
    expect(result.isReviewPosting).toBe(false);
  });

  it('should reset "isReviewPosting" with "postReviewAction.rejected"', () => {
    const result = offerData.reducer(
      {...initialState, isReviewPosting: true},
      postReviewAction.rejected(null, '', {offerId: '1', comment: 'Nice stay', rating: 5})
    );

    expect(result.isReviewPosting).toBe(false);
  });

  it('should update favorite status on currentOffer and nearbyOffers with "toggleFavoriteStatusAction.fulfilled"', () => {
    const currentOffer = makeFakeOffer({id: '1', isFavorite: false});
    const nearbyOffer = makeFakeOffer({id: '2', isFavorite: false});

    const resultWithCurrent = offerData.reducer(
      {...initialState, currentOffer, nearbyOffers: [nearbyOffer]},
      toggleFavoriteStatusAction.fulfilled({...currentOffer, isFavorite: true}, '', {
        offerId: '1',
        status: FavoriteStatus.Add,
      })
    );
    expect(resultWithCurrent.currentOffer?.isFavorite).toBe(true);
    expect(resultWithCurrent.nearbyOffers[0].isFavorite).toBe(false);

    const resultWithNearby = offerData.reducer(
      resultWithCurrent,
      toggleFavoriteStatusAction.fulfilled({...nearbyOffer, isFavorite: true}, '', {
        offerId: '2',
        status: FavoriteStatus.Add,
      })
    );
    expect(resultWithNearby.nearbyOffers[0].isFavorite).toBe(true);
  });

  it('should reset "isFavorite" on currentOffer and nearbyOffers with "logoutAction.fulfilled"', () => {
    const currentOffer = makeFakeOffer({id: '1', isFavorite: true});
    const nearbyOffer = makeFakeOffer({id: '2', isFavorite: true});

    const result = offerData.reducer(
      {...initialState, currentOffer, nearbyOffers: [nearbyOffer]},
      logoutAction.fulfilled(undefined, '', undefined)
    );

    expect(result.currentOffer?.isFavorite).toBe(false);
    expect(result.nearbyOffers[0].isFavorite).toBe(false);
  });
});
