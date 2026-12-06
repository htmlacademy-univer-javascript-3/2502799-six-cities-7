import {createAction} from '@reduxjs/toolkit';
import {CityName, Offers} from '../types/offer.ts';
import {AuthorizationStatusType, UserData} from '../types/auth.ts';

export const changeCity = createAction<CityName>('offers/changeCity');

export const fillOffers = createAction<Offers>('offers/fillOffers');

export const setOffersDataLoadingStatus = createAction<boolean>('offers/setOffersDataLoadingStatus');

export const requireAuthorization = createAction<AuthorizationStatusType>('user/requireAuthorization');

export const setUser = createAction<UserData | null>('user/setUser');
