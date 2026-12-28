import {Action, ThunkDispatch} from '@reduxjs/toolkit';
import {datatype, image, internet, lorem, name} from 'faker';
import {AuthorizationStatus, CITIES, DEFAULT_CITY, NameSpace} from '../const.ts';
import {createAPI} from '../services/api.ts';
import {CityName, Offer} from '../types/offer.ts';
import {Review} from '../types/review.ts';
import {UserData} from '../types/auth.ts';
import {State} from '../types/state.ts';

export type AppThunkDispatch = ThunkDispatch<
  State,
  ReturnType<typeof createAPI>,
  Action
>;

export const extractActionsTypes = (actions: Action<string>[]): string[] =>
  actions.map(({type}) => type);

export const makeFakeCityName = (): CityName =>
  CITIES[datatype.number({min: 0, max: CITIES.length - 1})];

export const makeFakeOffer = (overrides: Partial<Offer> = {}): Offer => ({
  id: datatype.uuid(),
  title: lorem.words(4),
  type: 'apartment',
  price: datatype.number({min: 50, max: 500}),
  previewImage: image.city(),
  city: {
    name: makeFakeCityName(),
    location: {
      latitude: datatype.float({min: 48, max: 53}),
      longitude: datatype.float({min: 2, max: 10}),
      zoom: 12,
    },
  },
  location: {
    latitude: datatype.float({min: 48, max: 53}),
    longitude: datatype.float({min: 2, max: 10}),
    zoom: 16,
  },
  isFavorite: false,
  isPremium: datatype.boolean(),
  rating: datatype.float({min: 1, max: 5, precision: 0.1}),
  ...overrides,
});

export const makeFakeReview = (overrides: Partial<Review> = {}): Review => ({
  id: datatype.uuid(),
  date: '2023-05-10T12:00:00.000Z',
  user: {
    name: name.firstName(),
    avatarUrl: internet.avatar(),
    isPro: datatype.boolean(),
  },
  comment: lorem.sentence(10),
  rating: datatype.number({min: 1, max: 5}),
  ...overrides,
});

export const makeFakeUser = (overrides: Partial<UserData> = {}): UserData => ({
  name: name.firstName(),
  avatarUrl: internet.avatar(),
  isPro: datatype.boolean(),
  email: internet.email(),
  token: datatype.uuid(),
  ...overrides,
});

export const makeFakeStore = (initialState: Partial<State> = {}): State => ({
  [NameSpace.Offers]: {
    city: DEFAULT_CITY,
    offers: [],
    isOffersDataLoading: false,
    hasError: false,
  },
  [NameSpace.Offer]: {
    currentOffer: null,
    nearbyOffers: [],
    reviews: [],
    isOfferDataLoading: false,
    isOfferNotFound: false,
    isReviewPosting: false,
  },
  [NameSpace.Favorites]: {
    favorites: [],
    isFavoritesDataLoading: false,
  },
  [NameSpace.User]: {
    authorizationStatus: AuthorizationStatus.NoAuth,
    user: null,
  },
  ...initialState,
});
