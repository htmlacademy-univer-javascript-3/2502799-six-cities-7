import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import {makeFakeOffer, makeFakeStore} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import OffersList from './offers-list.tsx';

describe('Component: OffersList', () => {
  const mockStoreCreator = configureMockStore<State, Action<string>>();

  it('should render all offers and call onCardHover on hover and unhover', async () => {
    const fakeOffers = [makeFakeOffer(), makeFakeOffer()];
    const handleCardHover = vi.fn();
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <OffersList offers={fakeOffers} onCardHover={handleCardHover} />
        </MemoryRouter>
      </Provider>
    );

    fakeOffers.forEach((offer) => {
      expect(screen.getByText(offer.title)).toBeInTheDocument();
    });

    const firstCard = screen.getAllByRole('article')[0];
    await userEvent.hover(firstCard);
    expect(handleCardHover).toHaveBeenCalledWith(fakeOffers[0].id);

    await userEvent.unhover(firstCard);
    expect(handleCardHover).toHaveBeenCalledWith(null);
  });
});
