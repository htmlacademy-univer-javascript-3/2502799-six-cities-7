import {CITIES, FavoriteStatus, SortType} from '../const.ts';

export type CityName = typeof CITIES[number];

export type SortOption = typeof SortType[keyof typeof SortType];

export type FavoriteStatusType = typeof FavoriteStatus[keyof typeof FavoriteStatus];

export type FavoriteToggleData = {
  offerId: string;
  status: FavoriteStatusType;
};

export type Location = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type City = {
  name: CityName;
  location: Location;
};

export type Host = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
};

export type Offer = {
  id: string;
  title: string;
  type: string;
  price: number;
  previewImage: string;
  city: City;
  location: Location;
  isFavorite: boolean;
  isPremium: boolean;
  rating: number;
  description?: string;
  bedrooms?: number;
  goods?: string[];
  host?: Host;
  images?: string[];
  maxAdults?: number;
};

export type Offers = Offer[];
