import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MockAdapter from 'axios-mock-adapter';
import {Provider} from 'react-redux';
import thunk from 'redux-thunk';
import {APIRoute, NameSpace} from '../../const.ts';
import {createAPI} from '../../services/api.ts';
import {postReviewAction} from '../../store/api-actions.ts';
import {
  AppThunkDispatch,
  extractActionsTypes,
  makeFakeReview,
  makeFakeStore,
} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import ReviewForm from './review-form.tsx';

const VALID_REVIEW_TEXT = 'This apartment was wonderful, spotless, quiet, and located right in the heart of the city.';

describe('Component: ReviewForm', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);

  beforeEach(() => {
    mockAxiosAdapter.reset();
  });

  it('should keep submit button disabled initially and enable it when rating and valid text are provided', async () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <ReviewForm offerId="offer-1" />
      </Provider>
    );

    const submitButton = screen.getByRole('button', {name: 'Submit'});
    expect(submitButton).toBeDisabled();

    await userEvent.click(screen.getByTitle('perfect'));
    await userEvent.type(screen.getByRole('textbox'), VALID_REVIEW_TEXT);

    expect(submitButton).toBeEnabled();
  });

  it('should select the one-star input when its label is clicked', async () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <ReviewForm offerId="offer-1" />
      </Provider>
    );

    await userEvent.click(screen.getByTitle('terribly'));

    const selectedRating = screen.getByRole('radio', {checked: true});
    expect(selectedRating).toHaveAttribute('id', '1-stars');
    expect(selectedRating).toHaveAttribute('value', '1');
  });

  it('should dispatch postReviewAction and reset form after successful submit', async () => {
    const fakeReview = makeFakeReview();
    mockAxiosAdapter.onPost(`${APIRoute.Comments}/offer-1`).reply(201, fakeReview);
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <ReviewForm offerId="offer-1" />
      </Provider>
    );

    const textarea = screen.getByRole('textbox');
    await userEvent.click(screen.getByTitle('good'));
    await userEvent.type(textarea, VALID_REVIEW_TEXT);
    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    expect(extractActionsTypes(store.getActions())).toContain(postReviewAction.pending.type);
    expect(textarea).toHaveValue('');
  });

  it('should show error message and keep form data when submit fails', async () => {
    mockAxiosAdapter.onPost(`${APIRoute.Comments}/offer-1`).reply(400);
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <ReviewForm offerId="offer-1" />
      </Provider>
    );

    const textarea = screen.getByRole('textbox');
    await userEvent.click(screen.getByTitle('good'));
    await userEvent.type(textarea, VALID_REVIEW_TEXT);
    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to submit review. Please try again.');
    expect(textarea).toHaveValue(VALID_REVIEW_TEXT);
  });

  it('should disable submit button when review text exceeds 300 characters', async () => {
    const store = mockStoreCreator(makeFakeStore());
    const longReviewText = 'a'.repeat(301);

    render(
      <Provider store={store}>
        <ReviewForm offerId="offer-1" />
      </Provider>
    );

    await userEvent.click(screen.getByTitle('perfect'));
    await userEvent.type(screen.getByRole('textbox'), longReviewText);

    expect(screen.getByRole('textbox')).toHaveValue(longReviewText);
    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();
  });

  it('should disable form controls while review is posting', () => {
    const store = mockStoreCreator(
      makeFakeStore({
        [NameSpace.Offer]: {
          currentOffer: null,
          nearbyOffers: [],
          reviews: [],
          isOfferDataLoading: false,
          isOfferNotFound: false,
          isReviewPosting: true,
        },
      })
    );

    render(
      <Provider store={store}>
        <ReviewForm offerId="offer-1" />
      </Provider>
    );

    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();
    screen.getAllByRole('radio').forEach((radio) => {
      expect(radio).toBeDisabled();
    });
  });
});
