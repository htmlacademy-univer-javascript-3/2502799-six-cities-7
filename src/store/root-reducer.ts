import {combineReducers} from '@reduxjs/toolkit';
import {NameSpace} from '../const.ts';
import {offersData} from './offers-data/offers-data.ts';
import {offerData} from './offer-data/offer-data.ts';
import {favoritesData} from './favorites-data/favorites-data.ts';
import {userProcess} from './user-process/user-process.ts';

export const rootReducer = combineReducers({
  [NameSpace.Offers]: offersData.reducer,
  [NameSpace.Offer]: offerData.reducer,
  [NameSpace.Favorites]: favoritesData.reducer,
  [NameSpace.User]: userProcess.reducer,
});
