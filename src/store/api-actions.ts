import {AxiosInstance} from 'axios';
import {createAsyncThunk} from '@reduxjs/toolkit';
import {AppDispatch, State} from '../types/state.ts';
import {FavoriteToggleData, Offer, Offers} from '../types/offer.ts';
import {AuthData, UserData} from '../types/auth.ts';
import {NewReview, Review, Reviews} from '../types/review.ts';
import {APIRoute} from '../const.ts';
import {dropToken, saveToken} from '../services/token.ts';

type OfferPageData = {
  offer: Offer;
  nearbyOffers: Offers;
  reviews: Reviews;
};

export const fetchOffersAction = createAsyncThunk<Offers, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offers/fetchOffers',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<Offers>(APIRoute.Offers);
    return data;
  },
);

export const fetchOfferDataAction = createAsyncThunk<OfferPageData, string, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offer/fetchOfferData',
  async (offerId, {extra: api}) => {
    const [offerResponse, nearbyResponse, reviewsResponse] = await Promise.all([
      api.get<Offer>(`${APIRoute.Offers}/${offerId}`),
      api.get<Offers>(`${APIRoute.Offers}/${offerId}/nearby`),
      api.get<Reviews>(`${APIRoute.Comments}/${offerId}`),
    ]);

    return {
      offer: offerResponse.data,
      nearbyOffers: nearbyResponse.data,
      reviews: reviewsResponse.data,
    };
  },
);

export const postReviewAction = createAsyncThunk<Review, NewReview, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offer/postReview',
  async ({offerId, comment, rating}, {extra: api}) => {
    const {data} = await api.post<Review>(`${APIRoute.Comments}/${offerId}`, {comment, rating});
    return data;
  },
);

export const fetchFavoriteOffersAction = createAsyncThunk<Offers, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'favorites/fetchFavorites',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<Offers>(APIRoute.Favorite);
    if (!Array.isArray(data)) {
      throw new Error('Expected a list of favorite offers.');
    }

    return data;
  },
);

export const toggleFavoriteStatusAction = createAsyncThunk<Offer, FavoriteToggleData, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'favorites/toggleStatus',
  async ({offerId, status}, {extra: api}) => {
    const {data} = await api.post<Offer>(`${APIRoute.Favorite}/${offerId}/${status}`);
    return data;
  },
);

export const checkAuthAction = createAsyncThunk<UserData, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/checkAuth',
  async (_arg, {dispatch, extra: api}) => {
    const {data} = await api.get<UserData>(APIRoute.Login);
    dispatch(fetchFavoriteOffersAction());
    return data;
  },
);

export const loginAction = createAsyncThunk<UserData, AuthData, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/login',
  async ({email, password}, {dispatch, extra: api}) => {
    const {data} = await api.post<UserData>(APIRoute.Login, {email, password});
    saveToken(data.token);
    dispatch(fetchFavoriteOffersAction());
    return data;
  },
);

export const logoutAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/logout',
  async (_arg, {extra: api}) => {
    await api.delete(APIRoute.Logout);
    dropToken();
  },
);
