export const RATING_STARS_TOTAL = 5;

export const CITIES = [
  'Paris',
  'Cologne',
  'Brussels',
  'Amsterdam',
  'Hamburg',
  'Dusseldorf',
] as const;

export const DEFAULT_CITY = 'Paris';

export const AppRoute = {
  Main: '/',
  Login: '/login',
  Favorites: '/favorites',
  Offer: '/offer/:id',
  NotFound: '*',
} as const;

export const AuthorizationStatus = {
  Auth: 'AUTH',
  NoAuth: 'NO_AUTH',
  Unknown: 'UNKNOWN',
} as const;

export const ReviewLength = {
  Min: 50,
  Max: 300,
} as const;

export const SortType = {
  Popular: 'Popular',
  PriceLowToHigh: 'Price: low to high',
  PriceHighToLow: 'Price: high to low',
  TopRatedFirst: 'Top rated first',
} as const;

export const APIRoute = {
  Offers: '/offers',
  Login: '/login',
  Logout: '/logout',
  Comments: '/comments',
  Favorite: '/favorite',
} as const;

export const NameSpace = {
  Offers: 'OFFERS',
  Offer: 'OFFER',
  Favorites: 'FAVORITES',
  User: 'USER',
} as const;

export const FavoriteStatus = {
  Add: 1,
  Remove: 0,
} as const;

export const OfferLimit = {
  NearbyPlaces: 3,
  Reviews: 10,
  Images: 6,
} as const;
