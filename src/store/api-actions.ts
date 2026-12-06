import {AxiosInstance} from 'axios';
import {createAsyncThunk} from '@reduxjs/toolkit';
import {AppDispatch, State} from '../types/state.ts';
import {Offers} from '../types/offer.ts';
import {APIRoute} from '../const.ts';
import {fillOffers, setOffersDataLoadingStatus} from './action.ts';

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
