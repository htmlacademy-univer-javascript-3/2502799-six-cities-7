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
import {logoutAction} from '../../store/api-actions.ts';
import {
  AppThunkDispatch,
  extractActionsTypes,
  makeFakeOffer,
  makeFakeStore,
  makeFakeUser,
} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import Header from './header.tsx';

describe('Component: Header', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);

  beforeEach(() => {
    mockAxiosAdapter.reset();
  });

  it('should render Sign in link for guest user', () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();
  });

  it('should render user email, favorite count, and Sign out for authorized user', () => {
    const fakeUser = makeFakeUser();
    const fakeFavorites = [makeFakeOffer({isFavorite: true}), makeFakeOffer({isFavorite: true})];
    const store = mockStoreCreator(
      makeFakeStore({
        [NameSpace.User]: {
          authorizationStatus: AuthorizationStatus.Auth,
          user: fakeUser,
        },
        [NameSpace.Favorites]: {
          favorites: fakeFavorites,
          isFavoritesDataLoading: false,
        },
      })
    );

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(fakeUser.email)).toBeInTheDocument();
    expect(screen.getByAltText(fakeUser.name)).toBeInTheDocument();
    expect(screen.getByText(String(fakeFavorites.length))).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
  });

  it('should dispatch logoutAction when clicking Sign out', async () => {
    mockAxiosAdapter.onDelete(APIRoute.Logout).reply(204);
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
          <Header />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.click(screen.getByText('Sign out'));

    expect(extractActionsTypes(store.getActions())).toContain(logoutAction.pending.type);
  });
});
