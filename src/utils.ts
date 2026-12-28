import {CITIES, RATING_STARS_TOTAL, SortType} from './const.ts';
import {CityName, Offers, SortOption} from './types/offer.ts';

export function getRatingWidth(rating: number): string {
  return `${(Math.round(rating) / RATING_STARS_TOTAL) * 100}%`;
}

export function formatReviewDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {month: 'long', year: 'numeric'});
}

export function formatDateTime(dateString: string): string {
  return dateString.slice(0, 10);
}

export function capitalizeFirstLetter(value: string): string {
  return value ? value[0].toUpperCase() + value.slice(1) : value;
}

export function getRandomCity(): CityName {
  const randomIndex = Math.floor(Math.random() * CITIES.length);
  return CITIES[randomIndex];
}

export function sortOffers(offers: Offers, sortType: SortOption): Offers {
  switch (sortType) {
    case SortType.PriceLowToHigh:
      return [...offers].sort((firstOffer, secondOffer) => firstOffer.price - secondOffer.price);
    case SortType.PriceHighToLow:
      return [...offers].sort((firstOffer, secondOffer) => secondOffer.price - firstOffer.price);
    case SortType.TopRatedFirst:
      return [...offers].sort((firstOffer, secondOffer) => secondOffer.rating - firstOffer.rating);
    case SortType.Popular:
    default:
      return offers;
  }
}
