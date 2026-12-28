import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MockAdapter from 'axios-mock-adapter';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import thunk from 'redux-thunk';
import {APIRoute, AppRoute, AuthorizationStatus, DEFAULT_CITY, NameSpace} from '../../const.ts';
import {createAPI} from '../../services/api.ts';
import {fetchOffersAction} from '../../store/api-actions.ts';
import {
  AppThunkDispatch,
  extractActionsTypes,
  makeFakeStore,
  makeFakeUser,
} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import App from './app.tsx';

describe('Application Routing', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);

  beforeEach(() => {
    mockAxiosAdapter.reset();
    mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, []);
  });

  const renderWithRouter = (route: string, state: State) => {
    const store = mockStoreCreator(state);

    return render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <App />
        </MemoryRouter>
      </Provider>
    );
  };

  it('should render Spinner when authorization status is Unknown', () => {
    const state = makeFakeStore({
      [NameSpace.User]: {
        authorizationStatus: AuthorizationStatus.Unknown,
        user: null,
      },
    });

    renderWithRouter(AppRoute.Main, state);

    expect(screen.getByText('Loading offers...')).toBeInTheDocument();
  });

  it('should render Spinner when offers data is loading', () => {
    const state = makeFakeStore({
      [NameSpace.Offers]: {
        city: DEFAULT_CITY,
        offers: [],
        isOffersDataLoading: true,
        hasError: false,
      },
    });

    renderWithRouter(AppRoute.Main, state);

    expect(screen.getByText('Loading offers...')).toBeInTheDocument();
  });

  it('should render ErrorMessage when offers failed to load and retry on click', async () => {
    mockAxiosAdapter.onGet(APIRoute.Offers).reply(200, []);
    const state = makeFakeStore({
      [NameSpace.Offers]: {
        city: DEFAULT_CITY,
        offers: [],
        isOffersDataLoading: false,
        hasError: true,
      },
    });
    const store = mockStoreCreator(state);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[AppRoute.Main]}>
          <App />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', {name: 'Try again'}));

    expect(extractActionsTypes(store.getActions())).toContain(fetchOffersAction.pending.type);
  });

  it('should render Main page when user navigates to "/"', () => {
    const state = makeFakeStore();

    renderWithRouter(AppRoute.Main, state);

    expect(screen.getByText('Cities')).toBeInTheDocument();
    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should render Login page when guest navigates to "/login"', () => {
    const state = makeFakeStore();

    renderWithRouter(AppRoute.Login, state);

    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
  });

  it('should redirect from "/login" to Main page when user is authorized', () => {
    const state = makeFakeStore({
      [NameSpace.User]: {
        authorizationStatus: AuthorizationStatus.Auth,
        user: makeFakeUser(),
      },
    });

    renderWithRouter(AppRoute.Login, state);

    expect(screen.getByText('Cities')).toBeInTheDocument();
  });

  it('should redirect from "/favorites" to Login page when guest visits it', () => {
    const state = makeFakeStore();

    renderWithRouter(AppRoute.Favorites, state);

    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
  });

  it('should render Favorites page when authorized user navigates to "/favorites"', () => {
    const state = makeFakeStore({
      [NameSpace.User]: {
        authorizationStatus: AuthorizationStatus.Auth,
        user: makeFakeUser(),
      },
    });

    renderWithRouter(AppRoute.Favorites, state);

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
  });

  it('should render NotFound page when user navigates to non-existent route', () => {
    const state = makeFakeStore();

    renderWithRouter('/non-existent-route', state);

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Страница не найдена')).toBeInTheDocument();
  });
});
