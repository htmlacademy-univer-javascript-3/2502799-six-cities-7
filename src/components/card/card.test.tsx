import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MockAdapter from 'axios-mock-adapter';
import {Provider} from 'react-redux';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import thunk from 'redux-thunk';
import {APIRoute, AppRoute, AuthorizationStatus, FavoriteStatus, NameSpace} from '../../const.ts';
import {createAPI} from '../../services/api.ts';
import {toggleFavoriteStatusAction} from '../../store/api-actions.ts';
import {
  AppThunkDispatch,
  extractActionsTypes,
  makeFakeOffer,
  makeFakeStore,
  makeFakeUser,
} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import Card from './card.tsx';

describe('Component: Card', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);

  beforeEach(() => {
    mockAxiosAdapter.reset();
  });

  it('should render offer details and Premium mark', () => {
    const fakeOffer = makeFakeOffer({isPremium: true});
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Card offer={fakeOffer} />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(fakeOffer.title)).toBeInTheDocument();
    expect(screen.getByText(`€${fakeOffer.price}`)).toBeInTheDocument();
    expect(screen.getByText(fakeOffer.type)).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('should call hover callbacks on mouse enter and leave', async () => {
    const fakeOffer = makeFakeOffer();
    const handleMouseEnter = vi.fn();
    const handleMouseLeave = vi.fn();
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Card
            offer={fakeOffer}
            onCardMouseEnter={handleMouseEnter}
            onCardMouseLeave={handleMouseLeave}
          />
        </MemoryRouter>
      </Provider>
    );

    const articleElement = screen.getByRole('article');
    await userEvent.hover(articleElement);
    expect(handleMouseEnter).toHaveBeenCalledWith(fakeOffer.id);

    await userEvent.unhover(articleElement);
    expect(handleMouseLeave).toHaveBeenCalledTimes(1);
  });

  it('should redirect guest to login page when clicking bookmark button', async () => {
    const fakeOffer = makeFakeOffer({isFavorite: false});
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[AppRoute.Main]}>
          <Routes>
            <Route path={AppRoute.Main} element={<Card offer={fakeOffer} />} />
            <Route path={AppRoute.Login} element={<h1>Login Page</h1>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    await userEvent.click(screen.getByRole('button'));

    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('should dispatch toggleFavoriteStatusAction when authorized user clicks bookmark', async () => {
    const fakeOffer = makeFakeOffer({id: 'offer-1', isFavorite: false});
    mockAxiosAdapter
      .onPost(`${APIRoute.Favorite}/${fakeOffer.id}/${FavoriteStatus.Add}`)
      .reply(200, {...fakeOffer, isFavorite: true});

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
          <Card offer={fakeOffer} />
        </MemoryRouter>
      </Provider>
    );

    await userEvent.click(screen.getByRole('button'));

    expect(extractActionsTypes(store.getActions())).toContain(
      toggleFavoriteStatusAction.pending.type
    );
  });
});
