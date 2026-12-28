import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import {NameSpace} from '../../const.ts';
import {changeCity} from '../../store/offers-data/offers-data.ts';
import {extractActionsTypes, makeFakeOffer, makeFakeStore} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import Main from './main.tsx';

describe('Page: Main', () => {
  const mockStoreCreator = configureMockStore<State, Action<string>>();

  it('should render MainEmpty when no offers exist for current city', () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Main />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should render offers count, offer cards, and dispatch changeCity on city click', async () => {
    const firstOffer = makeFakeOffer({
      id: '1',
      city: {
        name: 'Paris',
        location: {latitude: 48.85, longitude: 2.35, zoom: 12},
      },
    });
    const secondOffer = makeFakeOffer({
      id: '2',
      city: {
        name: 'Paris',
        location: {latitude: 48.86, longitude: 2.34, zoom: 12},
      },
    });

    const store = mockStoreCreator(
      makeFakeStore({
        [NameSpace.Offers]: {
          city: 'Paris',
          offers: [firstOffer, secondOffer],
          isOffersDataLoading: false,
          hasError: false,
        },
      })
    );

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Main />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('2 places to stay in Paris')).toBeInTheDocument();
    expect(screen.getByText(firstOffer.title)).toBeInTheDocument();
    expect(screen.getByText(secondOffer.title)).toBeInTheDocument();

    await userEvent.click(screen.getByText('Amsterdam'));

    expect(extractActionsTypes(store.getActions())).toContain(changeCity.type);
  });
});
