import {createAction} from '@reduxjs/toolkit';
import {CityName, Offers} from '../types/offer.ts';

export const changeCity = createAction<CityName>('offers/changeCity');

export const fillOffers = createAction<Offers>('offers/fillOffers');

export const setOffersDataLoadingStatus = createAction<boolean>('offers/setOffersDataLoadingStatus');
