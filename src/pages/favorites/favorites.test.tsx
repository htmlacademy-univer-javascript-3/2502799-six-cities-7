import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MockAdapter from 'axios-mock-adapter';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import thunk from 'redux-thunk';
import {APIRoute, AuthorizationStatus, NameSpace} from '../../const.ts';
import {createAPI} from '../../services/api.ts';
import {changeCity} from '../../store/offers-data/offers-data.ts';
import {AppThunkDispatch, makeFakeOffer, makeFakeStore, makeFakeUser} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import Favorites from './favorites.tsx';

describe('Page: Favorites', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);

  beforeEach(() => {
    mockAxiosAdapter.reset();
    mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, []);
  });

  it('should render Spinner while favorites data is loading', () => {
    const store = mockStoreCreator(
      makeFakeStore({
        [NameSpace.Favorites]: {
          favorites: [],
          isFavoritesDataLoading: true,
        },
        [NameSpace.User]: {
          authorizationStatus: AuthorizationStatus.Auth,
          user: makeFakeUser(),
        },
      })
    );

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Favorites />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Loading offers...')).toBeInTheDocument();
  });

  it('should render empty state when there are no favorites', () => {
    const store = mockStoreCreator(
      makeFakeStore({
        [NameSpace.User]: {
          authorizationStatus: AuthorizationStatus.Auth,
          user: makeFakeUser(),
        },
      })
    );

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Favorites />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
  });

  it('should render grouped favorite offers and dispatch changeCity on city click', async () => {
    const favoriteOffer = makeFakeOffer({
      isFavorite: true,
      city: {
        name: 'Amsterdam',
        location: {latitude: 52.37, longitude: 4.89, zoom: 12},
      },
    });

    const store = mockStoreCreator(
      makeFakeStore({
        [NameSpace.Favorites]: {
          favorites: [favoriteOffer],
          isFavoritesDataLoading: false,
        },
        [NameSpace.User]: {
          authorizationStatus: AuthorizationStatus.Auth,
          user: makeFakeUser(),
        },
      })
    );

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Favorites />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Saved listing')).toBeInTheDocument();
    expect(screen.getByText('Amsterdam')).toBeInTheDocument();
    expect(screen.getByText(favoriteOffer.title)).toBeInTheDocument();

    await userEvent.click(screen.getByText('Amsterdam'));
    expect(store.getActions()).toContainEqual(changeCity('Amsterdam'));
  });
});
