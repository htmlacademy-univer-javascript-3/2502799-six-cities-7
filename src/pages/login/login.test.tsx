import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MockAdapter from 'axios-mock-adapter';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import thunk from 'redux-thunk';
import {APIRoute} from '../../const.ts';
import {createAPI} from '../../services/api.ts';
import {loginAction} from '../../store/api-actions.ts';
import {
  AppThunkDispatch,
  extractActionsTypes,
  makeFakeStore,
  makeFakeUser,
} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import Login from './login.tsx';

describe('Page: Login', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);

  beforeEach(() => {
    mockAxiosAdapter.reset();
    localStorage.clear();
  });

  it('should render login form and update inputs on user typing', async () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInput = screen.getByPlaceholderText('Password');

    await userEvent.type(emailInput, 'test@mail.com');
    await userEvent.type(passwordInput, 'password1');

    expect(emailInput).toHaveValue('test@mail.com');
    expect(passwordInput).toHaveValue('password1');
  });

  it('should dispatch loginAction on valid form submit', async () => {
    const fakeUser = makeFakeUser({email: 'test@mail.com'});
    mockAxiosAdapter.onPost(APIRoute.Login).reply(200, fakeUser);
    mockAxiosAdapter.onGet(APIRoute.Favorite).reply(200, []);
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.type(screen.getByPlaceholderText('Email'), 'test@mail.com');
    await userEvent.type(screen.getByPlaceholderText('Password'), 'password1');
    await userEvent.click(screen.getByRole('button', {name: 'Sign in'}));

    expect(extractActionsTypes(store.getActions())).toContain(loginAction.pending.type);
  });

  it('should not dispatch loginAction when password contains only spaces', async () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.type(screen.getByPlaceholderText('Email'), 'test@mail.com');
    await userEvent.type(screen.getByPlaceholderText('Password'), '   ');
    await userEvent.click(screen.getByRole('button', {name: 'Sign in'}));

    expect(extractActionsTypes(store.getActions())).not.toContain(loginAction.pending.type);
  });
});
