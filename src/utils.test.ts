import {CITIES, SortType} from './const.ts';
import {makeFakeOffer} from './test-utils/mocks.ts';
import {
  capitalizeFirstLetter,
  formatDateTime,
  formatReviewDate,
  getRandomCity,
  getRatingWidth,
  sortOffers,
} from './utils.ts';

describe('Utils', () => {
  describe('getRatingWidth', () => {
    it('should convert rounded rating to percentage string', () => {
      expect(getRatingWidth(4)).toBe('80%');
      expect(getRatingWidth(4.6)).toBe('100%');
      expect(getRatingWidth(3.4)).toBe('60%');
    });
  });

  describe('formatReviewDate', () => {
    it('should format ISO date to Month Year', () => {
      expect(formatReviewDate('2023-05-10T12:00:00.000Z')).toBe('May 2023');
    });
  });

  describe('formatDateTime', () => {
    it('should return YYYY-MM-DD part of ISO date string', () => {
      expect(formatDateTime('2023-05-10T12:00:00.000Z')).toBe('2023-05-10');
    });
  });

  describe('capitalizeFirstLetter', () => {
    it('should capitalize first character and handle empty string', () => {
      expect(capitalizeFirstLetter('apartment')).toBe('Apartment');
      expect(capitalizeFirstLetter('Room')).toBe('Room');
      expect(capitalizeFirstLetter('')).toBe('');
    });
  });

  describe('getRandomCity', () => {
    it('should return a valid city from CITIES', () => {
      expect(CITIES).toContain(getRandomCity());
    });
  });

  describe('sortOffers', () => {
    const firstOffer = makeFakeOffer({id: '1', price: 200, rating: 3.5});
    const secondOffer = makeFakeOffer({id: '2', price: 100, rating: 5.0});
    const thirdOffer = makeFakeOffer({id: '3', price: 300, rating: 4.2});
    const offers = [firstOffer, secondOffer, thirdOffer];

    it('should keep original order for Popular', () => {
      expect(sortOffers(offers, SortType.Popular)).toEqual([firstOffer, secondOffer, thirdOffer]);
    });

    it('should sort ascending by price for PriceLowToHigh', () => {
      expect(sortOffers(offers, SortType.PriceLowToHigh)).toEqual([secondOffer, firstOffer, thirdOffer]);
    });

    it('should sort descending by price for PriceHighToLow', () => {
      expect(sortOffers(offers, SortType.PriceHighToLow)).toEqual([thirdOffer, firstOffer, secondOffer]);
    });

    it('should sort descending by rating for TopRatedFirst', () => {
      expect(sortOffers(offers, SortType.TopRatedFirst)).toEqual([secondOffer, thirdOffer, firstOffer]);
    });
  });
});
