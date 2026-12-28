import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import MockAdapter from 'axios-mock-adapter';
import thunk from 'redux-thunk';
import {APIRoute, FavoriteStatus} from '../const.ts';
import {createAPI} from '../services/api.ts';
import {
  AppThunkDispatch,
  extractActionsTypes,
  makeFakeOffer,
  makeFakeReview,
  makeFakeStore,
  makeFakeUser,
} from '../test-utils/mocks.ts';
import {State} from '../types/state.ts';
import {
  checkAuthAction,
  fetchFavoriteOffersAction,
  fetchOfferDataAction,
  fetchOffersAction,
  loginAction,
  logoutAction,
  postReviewAction,
  toggleFavoriteStatusAction,
} from './api-actions.ts';

describe('Async actions', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);
  let store: ReturnType<typeof mockStoreCreator>;

  beforeEach(() => {
    store = mockStoreCreator(makeFakeStore());
    mockAxiosAdapter.reset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('fetchOffersAction', () => {
    it('should dispatch pending and fulfilled when server responds 200', async () => {
      const mockOffers = [makeFakeOffer(), makeFakeOffer()];
      mockAxiosAdapter.onGet(APIRoute.Offers).reply(200, mockOffers);

      await store.dispatch(fetchOffersAction());

      const emittedActions = store.getActions();
      const extractedTypes = extractActionsTypes(emittedActions);
      const fulfilledAction = emittedActions.at(1) as ReturnType<typeof fetchOffersAction.fulfilled>;

      expect(extractedTypes).toEqual([
        fetchOffersAction.pending.type,
        fetchOffersAction.fulfilled.type,
      ]);
      expect(fulfilledAction.payload).toEqual(mockOffers);
    });

    it('should dispatch pending and rejected when server responds 400', async () => {
      mockAxiosAdapter.onGet(APIRoute.Offers).reply(400);

      await store.dispatch(fetchOffersAction());

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toEqual([
        fetchOffersAction.pending.type,
        fetchOffersAction.rejected.type,
      ]);
    });
  });

  describe('fetchOfferDataAction', () => {
    it('should dispatch pending and fulfilled when all endpoints respond 200', async () => {
      const mockOffer = makeFakeOffer({id: 'offer-1'});
      const mockNearbyOffers = [makeFakeOffer()];
      const mockReviews = [makeFakeReview()];

      mockAxiosAdapter.onGet(`${APIRoute.Offers}/offer-1`).reply(200, mockOffer);
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/offer-1/nearby`).reply(200, mockNearbyOffers);
      mockAxiosAdapter.onGet(`${APIRoute.Comments}/offer-1`).reply(200, mockReviews);

      await store.dispatch(fetchOfferDataAction('offer-1'));

      const emittedActions = store.getActions();
      const extractedTypes = extractActionsTypes(emittedActions);
      const fulfilledAction = emittedActions.at(1) as ReturnType<typeof fetchOfferDataAction.fulfilled>;

      expect(extractedTypes).toEqual([
        fetchOfferDataAction.pending.type,
        fetchOfferDataAction.fulfilled.type,
      ]);
      expect(fulfilledAction.payload).toEqual({
        offer: mockOffer,
        nearbyOffers: mockNearbyOffers,
        reviews: mockReviews,
      });
    });

    it('should dispatch pending and rejected when offer is not found (404)', async () => {
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/unknown`).reply(404);
      mockAxiosAdapter.onGet(`${APIRoute.Offers}/unknown/nearby`).reply(404);
      mockAxiosAdapter.onGet(`${APIRoute.Comments}/unknown`).reply(404);

      await store.dispatch(fetchOfferDataAction('unknown'));

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toEqual([
        fetchOfferDataAction.pending.type,
        fetchOfferDataAction.rejected.type,
      ]);
    });
  });

  describe('postReviewAction', () => {
    it('should dispatch pending and fulfilled when server responds 201', async () => {
      const mockReview = makeFakeReview();
      mockAxiosAdapter.onPost(`${APIRoute.Comments}/offer-1`).reply(201, mockReview);

      await store.dispatch(postReviewAction({
        offerId: 'offer-1',
        comment: mockReview.comment,
        rating: mockReview.rating,
      }));

      const emittedActions = store.getActions();
      const extractedTypes = extractActionsTypes(emittedActions);
      const fulfilledAction = emittedActions.at(1) as ReturnType<typeof postReviewAction.fulfilled>;

      expect(extractedTypes).toEqual([
        postReviewAction.pending.type,
        postReviewAction.fulfilled.type,
      ]);
      expect(fulfilledAction.payload).toEqual(mockReview);
    });

    it('should dispatch pending and rejected when server responds 400', async () => {
      mockAxiosAdapter.onPost(`${APIRoute.Comments}/offer-1`).reply(400);

      await store.dispatch(postReviewAction({
        offerId: 'offer-1',
        comment: 'Short',
        rating: 1,
      }));

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toEqual([
        postReviewAction.pending.type,
        postReviewAction.rejected.type,
      ]);
    });
  });

  describe('fetchFavoriteOffersAction', () => {
    it('should reject an empty response body instead of storing it as a list', async () => {
      mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, '');

      const result = await store.dispatch(fetchFavoriteOffersAction());

      expect(result.type).toBe(fetchFavoriteOffersAction.rejected.type);
    });

    it('should dispatch pending and fulfilled when server responds 200', async () => {
      const mockFavorites = [makeFakeOffer({isFavorite: true})];
      mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, mockFavorites);

      await store.dispatch(fetchFavoriteOffersAction());

      const emittedActions = store.getActions();
      const extractedTypes = extractActionsTypes(emittedActions);
      const fulfilledAction = emittedActions.at(1) as ReturnType<typeof fetchFavoriteOffersAction.fulfilled>;

      expect(extractedTypes).toEqual([
        fetchFavoriteOffersAction.pending.type,
        fetchFavoriteOffersAction.fulfilled.type,
      ]);
      expect(fulfilledAction.payload).toEqual(mockFavorites);
    });

    it('should dispatch pending and rejected when server responds 401', async () => {
      mockAxiosAdapter.onGet(APIRoute.Favorite).reply(401);

      await store.dispatch(fetchFavoriteOffersAction());

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toEqual([
        fetchFavoriteOffersAction.pending.type,
        fetchFavoriteOffersAction.rejected.type,
      ]);
    });
  });

  describe('toggleFavoriteStatusAction', () => {
    it('should dispatch pending and fulfilled when server responds 200', async () => {
      const updatedOffer = makeFakeOffer({id: 'offer-1', isFavorite: true});
      mockAxiosAdapter
        .onPost(`${APIRoute.Favorite}/offer-1/${FavoriteStatus.Add}`)
        .reply(200, updatedOffer);

      await store.dispatch(toggleFavoriteStatusAction({
        offerId: 'offer-1',
        status: FavoriteStatus.Add,
      }));

      const emittedActions = store.getActions();
      const extractedTypes = extractActionsTypes(emittedActions);
      const fulfilledAction = emittedActions.at(1) as ReturnType<typeof toggleFavoriteStatusAction.fulfilled>;

      expect(extractedTypes).toEqual([
        toggleFavoriteStatusAction.pending.type,
        toggleFavoriteStatusAction.fulfilled.type,
      ]);
      expect(fulfilledAction.payload).toEqual(updatedOffer);
    });

    it('should dispatch pending and rejected when server responds 401', async () => {
      mockAxiosAdapter
        .onPost(`${APIRoute.Favorite}/offer-1/${FavoriteStatus.Add}`)
        .reply(401);

      await store.dispatch(toggleFavoriteStatusAction({
        offerId: 'offer-1',
        status: FavoriteStatus.Add,
      }));

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toEqual([
        toggleFavoriteStatusAction.pending.type,
        toggleFavoriteStatusAction.rejected.type,
      ]);
    });
  });

  describe('checkAuthAction', () => {
    it('should dispatch checkAuth pending, fetchFavoriteOffers pending, and checkAuth fulfilled on 200', async () => {
      const mockUser = makeFakeUser();
      mockAxiosAdapter.onGet(APIRoute.Login).reply(200, mockUser);
      mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, []);

      await store.dispatch(checkAuthAction());

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toContain(checkAuthAction.pending.type);
      expect(extractedTypes).toContain(fetchFavoriteOffersAction.pending.type);
      expect(extractedTypes).toContain(checkAuthAction.fulfilled.type);
    });

    it('should dispatch pending and rejected when server responds 401', async () => {
      mockAxiosAdapter.onGet(APIRoute.Login).reply(401);

      await store.dispatch(checkAuthAction());

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toEqual([
        checkAuthAction.pending.type,
        checkAuthAction.rejected.type,
      ]);
    });
  });

  describe('loginAction', () => {
    it('should save token and dispatch pending, fetchFavoriteOffers pending, and fulfilled on 200', async () => {
      const mockUser = makeFakeUser();
      const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
      mockAxiosAdapter.onPost(APIRoute.Login).reply(200, mockUser);
      mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, []);

      await store.dispatch(loginAction({email: mockUser.email, password: 'password1'}));

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(setItemSpy).toHaveBeenCalledTimes(1);
      expect(setItemSpy).toHaveBeenCalledWith('six-cities-token', mockUser.token);
      expect(extractedTypes).toContain(loginAction.pending.type);
      expect(extractedTypes).toContain(fetchFavoriteOffersAction.pending.type);
      expect(extractedTypes).toContain(loginAction.fulfilled.type);
    });

    it('should dispatch pending and rejected when server responds 400', async () => {
      mockAxiosAdapter.onPost(APIRoute.Login).reply(400);

      await store.dispatch(loginAction({email: 'bad@mail.com', password: 'wrong'}));

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(extractedTypes).toEqual([
        loginAction.pending.type,
        loginAction.rejected.type,
      ]);
    });
  });

  describe('logoutAction', () => {
    it('should remove token and dispatch pending and fulfilled when server responds 204', async () => {
      const removeItemSpy = vi.spyOn(Storage.prototype, 'removeItem');
      mockAxiosAdapter.onDelete(APIRoute.Logout).reply(204);

      await store.dispatch(logoutAction());

      const extractedTypes = extractActionsTypes(store.getActions());

      expect(removeItemSpy).toHaveBeenCalledTimes(1);
      expect(removeItemSpy).toHaveBeenCalledWith('six-cities-token');
      expect(extractedTypes).toEqual([
        logoutAction.pending.type,
        logoutAction.fulfilled.type,
      ]);
    });
  });
});
