import {AxiosInstance} from 'axios';
import {createAsyncThunk} from '@reduxjs/toolkit';
import {AppDispatch, State} from '../types/state.ts';
import {Offer, Offers} from '../types/offer.ts';
import {AuthData, UserData} from '../types/auth.ts';
import {NewReview, Review, Reviews} from '../types/review.ts';
import {APIRoute, AuthorizationStatus} from '../const.ts';
import {dropToken, saveToken} from '../services/token.ts';
import {
  addReview,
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

export const fetchOffersAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offers/fetchOffers',
  async (_arg, {dispatch, extra: api}) => {
    dispatch(setOffersDataLoadingStatus(true));
    try {
      const {data} = await api.get<Offers>(APIRoute.Offers);
      dispatch(fillOffers(data));
    } finally {
      dispatch(setOffersDataLoadingStatus(false));
    }
  },
);

export const fetchOfferDataAction = createAsyncThunk<void, string, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offer/fetchOfferData',
  async (offerId, {dispatch, extra: api}) => {
    dispatch(setOfferDataLoadingStatus(true));
    dispatch(setOfferNotFoundStatus(false));

    try {
      const [offerResponse, nearbyResponse, reviewsResponse] = await Promise.all([
        api.get<Offer>(`${APIRoute.Offers}/${offerId}`),
        api.get<Offers>(`${APIRoute.Offers}/${offerId}/nearby`),
        api.get<Reviews>(`${APIRoute.Comments}/${offerId}`),
      ]);

      dispatch(setCurrentOffer(offerResponse.data));
      dispatch(setNearbyOffers(nearbyResponse.data));
      dispatch(setReviews(reviewsResponse.data));
    } catch {
      dispatch(setCurrentOffer(null));
      dispatch(setNearbyOffers([]));
      dispatch(setReviews([]));
      dispatch(setOfferNotFoundStatus(true));
    } finally {
      dispatch(setOfferDataLoadingStatus(false));
    }
  },
);

export const postReviewAction = createAsyncThunk<void, NewReview, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offer/postReview',
  async ({offerId, comment, rating}, {dispatch, extra: api}) => {
    dispatch(setReviewPostingStatus(true));
    try {
      const {data} = await api.post<Review>(`${APIRoute.Comments}/${offerId}`, {comment, rating});
      dispatch(addReview(data));
    } finally {
      dispatch(setReviewPostingStatus(false));
    }
  },
);

export const checkAuthAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/checkAuth',
  async (_arg, {dispatch, extra: api}) => {
    try {
      const {data} = await api.get<UserData>(APIRoute.Login);
      dispatch(setUser(data));
      dispatch(requireAuthorization(AuthorizationStatus.Auth));
    } catch {
      dispatch(setUser(null));
      dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
    }
  },
);

export const loginAction = createAsyncThunk<void, AuthData, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/login',
  async ({email, password}, {dispatch, extra: api}) => {
    const {data} = await api.post<UserData>(APIRoute.Login, {email, password});
    saveToken(data.token);
    dispatch(setUser(data));
    dispatch(requireAuthorization(AuthorizationStatus.Auth));
  },
);

export const logoutAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/logout',
  async (_arg, {dispatch, extra: api}) => {
    await api.delete(APIRoute.Logout);
    dropToken();
    dispatch(setUser(null));
    dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
  },
);
