import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import {Provider} from 'react-redux';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, NameSpace} from '../../const.ts';
import {makeFakeStore, makeFakeUser} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import PrivateRoute from './private-route.tsx';

describe('Component: PrivateRoute', () => {
  const mockStoreCreator = configureMockStore<State, Action<string>>();

  it('should redirect to login route when user is not authorized', () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[AppRoute.Favorites]}>
          <Routes>
            <Route path={AppRoute.Login} element={<h1>Public Route</h1>} />
            <Route
              path={AppRoute.Favorites}
              element={
                <PrivateRoute>
                  <h1>Private Route</h1>
                </PrivateRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Public Route')).toBeInTheDocument();
    expect(screen.queryByText('Private Route')).not.toBeInTheDocument();
  });

  it('should render protected component when user is authorized', () => {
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
        <MemoryRouter initialEntries={[AppRoute.Favorites]}>
          <Routes>
            <Route path={AppRoute.Login} element={<h1>Public Route</h1>} />
            <Route
              path={AppRoute.Favorites}
              element={
                <PrivateRoute>
                  <h1>Private Route</h1>
                </PrivateRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Private Route')).toBeInTheDocument();
    expect(screen.queryByText('Public Route')).not.toBeInTheDocument();
  });
});
