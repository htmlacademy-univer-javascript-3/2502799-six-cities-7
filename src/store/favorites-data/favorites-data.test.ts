import {FavoriteStatus} from '../../const.ts';
import {makeFakeOffer} from '../../test-utils/mocks.ts';
import {
  fetchFavoriteOffersAction,
  logoutAction,
  toggleFavoriteStatusAction,
} from '../api-actions.ts';
import {favoritesData} from './favorites-data.ts';

describe('FavoritesData Slice', () => {
  const initialState = {
    favorites: [],
    isFavoritesDataLoading: false,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};
    const result = favoritesData.reducer(initialState, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return default initial state with empty action and undefined state', () => {
    const emptyAction = {type: ''};
    const result = favoritesData.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should set "isFavoritesDataLoading" to "true" with "fetchFavoriteOffersAction.pending"', () => {
    const result = favoritesData.reducer(
      initialState,
      fetchFavoriteOffersAction.pending('', undefined)
    );

    expect(result.isFavoritesDataLoading).toBe(true);
  });

  it('should fill favorites and stop loading with "fetchFavoriteOffersAction.fulfilled"', () => {
    const fakeFavorites = [makeFakeOffer({isFavorite: true})];
    const result = favoritesData.reducer(
      {...initialState, isFavoritesDataLoading: true},
      fetchFavoriteOffersAction.fulfilled(fakeFavorites, '', undefined)
    );

    expect(result.favorites).toEqual(fakeFavorites);
    expect(result.isFavoritesDataLoading).toBe(false);
  });

  it('should stop loading with "fetchFavoriteOffersAction.rejected"', () => {
    const result = favoritesData.reducer(
      {...initialState, isFavoritesDataLoading: true},
      fetchFavoriteOffersAction.rejected(null, '', undefined)
    );

    expect(result.isFavoritesDataLoading).toBe(false);
  });

  it('should add offer to favorites when status becomes favorite', () => {
    const newFavorite = makeFakeOffer({id: '1', isFavorite: true});
    const result = favoritesData.reducer(
      initialState,
      toggleFavoriteStatusAction.fulfilled(newFavorite, '', {
        offerId: '1',
        status: FavoriteStatus.Add,
      })
    );

    expect(result.favorites).toEqual([newFavorite]);
  });

  it('should remove offer from favorites when status becomes non-favorite', () => {
    const existingFavorite = makeFakeOffer({id: '1', isFavorite: true});
    const removedOffer = {...existingFavorite, isFavorite: false};

    const result = favoritesData.reducer(
      {...initialState, favorites: [existingFavorite]},
      toggleFavoriteStatusAction.fulfilled(removedOffer, '', {
        offerId: '1',
        status: FavoriteStatus.Remove,
      })
    );

    expect(result.favorites).toEqual([]);
  });

  it('should clear favorites with "logoutAction.fulfilled"', () => {
    const result = favoritesData.reducer(
      {...initialState, favorites: [makeFakeOffer({isFavorite: true})]},
      logoutAction.fulfilled(undefined, '', undefined)
    );

    expect(result.favorites).toEqual([]);
  });
});
