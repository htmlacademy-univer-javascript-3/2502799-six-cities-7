import {DEFAULT_CITY, FavoriteStatus} from '../../const.ts';
import {CityName, Offers} from '../../types/offer.ts';
import {makeFakeOffer} from '../../test-utils/mocks.ts';
import {
  fetchOffersAction,
  logoutAction,
  toggleFavoriteStatusAction,
} from '../api-actions.ts';
import {changeCity, offersData} from './offers-data.ts';

describe('OffersData Slice', () => {
  const initialState: {
    city: CityName;
    offers: Offers;
    isOffersDataLoading: boolean;
    hasError: boolean;
  } = {
    city: DEFAULT_CITY,
    offers: [],
    isOffersDataLoading: false,
    hasError: false,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};
    const result = offersData.reducer(initialState, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return default initial state with empty action and undefined state', () => {
    const emptyAction = {type: ''};
    const result = offersData.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should change city with "changeCity" action', () => {
    const result = offersData.reducer(initialState, changeCity('Amsterdam'));

    expect(result.city).toBe('Amsterdam');
  });

  it('should set "isOffersDataLoading" to "true" and clear "hasError" with "fetchOffersAction.pending"', () => {
    const result = offersData.reducer(
      {...initialState, hasError: true},
      fetchOffersAction.pending('', undefined)
    );

    expect(result.isOffersDataLoading).toBe(true);
    expect(result.hasError).toBe(false);
  });

  it('should fill offers and set "isOffersDataLoading" to "false" with "fetchOffersAction.fulfilled"', () => {
    const fakeOffers = [makeFakeOffer(), makeFakeOffer()];
    const result = offersData.reducer(
      {...initialState, isOffersDataLoading: true, hasError: true},
      fetchOffersAction.fulfilled(fakeOffers, '', undefined)
    );

    expect(result.offers).toEqual(fakeOffers);
    expect(result.isOffersDataLoading).toBe(false);
    expect(result.hasError).toBe(false);
  });

  it('should set "isOffersDataLoading" to "false" and "hasError" to "true" with "fetchOffersAction.rejected"', () => {
    const result = offersData.reducer(
      {...initialState, isOffersDataLoading: true},
      fetchOffersAction.rejected(null, '', undefined)
    );

    expect(result.isOffersDataLoading).toBe(false);
    expect(result.hasError).toBe(true);
  });

  it('should update favorite status for matching offer with "toggleFavoriteStatusAction.fulfilled"', () => {
    const firstOffer = makeFakeOffer({id: '1', isFavorite: false});
    const secondOffer = makeFakeOffer({id: '2', isFavorite: false});
    const updatedOffer = {...firstOffer, isFavorite: true};

    const result = offersData.reducer(
      {...initialState, offers: [firstOffer, secondOffer]},
      toggleFavoriteStatusAction.fulfilled(updatedOffer, '', {
        offerId: '1',
        status: FavoriteStatus.Add,
      })
    );

    expect(result.offers[0].isFavorite).toBe(true);
    expect(result.offers[1].isFavorite).toBe(false);
  });

  it('should reset "isFavorite" for all offers with "logoutAction.fulfilled"', () => {
    const firstOffer = makeFakeOffer({id: '1', isFavorite: true});
    const secondOffer = makeFakeOffer({id: '2', isFavorite: true});

    const result = offersData.reducer(
      {...initialState, offers: [firstOffer, secondOffer]},
      logoutAction.fulfilled(undefined, '', undefined)
    );

    expect(result.offers.every((offer) => !offer.isFavorite)).toBe(true);
  });
});
