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
  makeFakeReview,
  makeFakeStore,
  makeFakeUser,
} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import Offer from './offer.tsx';

describe('Page: Offer', () => {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middleware = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middleware);

  const mockOffer = makeFakeOffer({
    id: 'offer-1',
    isFavorite: false,
    description: 'Cozy place in central Amsterdam',
    bedrooms: 2,
    maxAdults: 4,
    goods: ['Wi-Fi', 'Kitchen'],
    host: {
      name: 'Angelina',
      avatarUrl: 'img/avatar-angelina.jpg',
      isPro: true,
    },
    images: ['img/apartment-01.jpg'],
  });
  const mockNearbyOffer = makeFakeOffer({id: 'offer-2'});
  const mockReview = makeFakeReview();

  beforeEach(() => {
    mockAxiosAdapter.reset();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    mockAxiosAdapter.onGet(`${APIRoute.Offers}/offer-1`).reply(200, mockOffer);
    mockAxiosAdapter.onGet(`${APIRoute.Offers}/offer-1/nearby`).reply(200, [mockNearbyOffer]);
    mockAxiosAdapter.onGet(`${APIRoute.Comments}/offer-1`).reply(200, [mockReview]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const renderOfferPage = (state: State) => {
    const store = mockStoreCreator(state);

    return {
      store,
      ...render(
        <Provider store={store}>
          <MemoryRouter initialEntries={['/offer/offer-1']}>
            <Routes>
              <Route path={AppRoute.Offer} element={<Offer />} />
              <Route path={AppRoute.Login} element={<h1>Login Page</h1>} />
            </Routes>
          </MemoryRouter>
        </Provider>
      ),
    };
  };

  it('should render Spinner when offer data is loading', () => {
    renderOfferPage(
      makeFakeStore({
        [NameSpace.Offer]: {
          currentOffer: null,
          nearbyOffers: [],
          reviews: [],
          isOfferDataLoading: true,
          isOfferNotFound: false,
          isReviewPosting: false,
        },
      })
    );

    expect(screen.getByText('Loading offers...')).toBeInTheDocument();
  });

  it('should render NotFound when offer is not found', () => {
    renderOfferPage(
      makeFakeStore({
        [NameSpace.Offer]: {
          currentOffer: null,
          nearbyOffers: [],
          reviews: [],
          isOfferDataLoading: false,
          isOfferNotFound: true,
          isReviewPosting: false,
        },
      })
    );

    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('should render offer details, reviews, nearby offers, and hide ReviewForm for guest', () => {
    renderOfferPage(
      makeFakeStore({
        [NameSpace.Offer]: {
          currentOffer: mockOffer,
          nearbyOffers: [mockNearbyOffer],
          reviews: [mockReview],
          isOfferDataLoading: false,
          isOfferNotFound: false,
          isReviewPosting: false,
        },
      })
    );

    expect(screen.getByRole('heading', {name: mockOffer.title})).toBeInTheDocument();
    expect(screen.getByText('Cozy place in central Amsterdam')).toBeInTheDocument();
    expect(screen.getByText(mockReview.comment)).toBeInTheDocument();
    expect(screen.getByText(mockNearbyOffer.title)).toBeInTheDocument();
    expect(screen.queryByText('Your review')).not.toBeInTheDocument();
  });

  it('should show ReviewForm for authorized user and dispatch toggleFavoriteStatusAction on bookmark click', async () => {
    mockAxiosAdapter
      .onPost(`${APIRoute.Favorite}/${mockOffer.id}/${FavoriteStatus.Add}`)
      .reply(200, {...mockOffer, isFavorite: true});

    const {store, container} = renderOfferPage(
      makeFakeStore({
        [NameSpace.Offer]: {
          currentOffer: mockOffer,
          nearbyOffers: [mockNearbyOffer],
          reviews: [mockReview],
          isOfferDataLoading: false,
          isOfferNotFound: false,
          isReviewPosting: false,
        },
        [NameSpace.User]: {
          authorizationStatus: AuthorizationStatus.Auth,
          user: makeFakeUser(),
        },
      })
    );

    expect(screen.getByText('Your review')).toBeInTheDocument();

    const bookmarkButton = container.querySelector('.offer__bookmark-button') as HTMLButtonElement;
    await userEvent.click(bookmarkButton);

    expect(extractActionsTypes(store.getActions())).toContain(
      toggleFavoriteStatusAction.pending.type
    );
  });

  it('should redirect guest to login page when clicking offer bookmark button', async () => {
    const {container} = renderOfferPage(
      makeFakeStore({
        [NameSpace.Offer]: {
          currentOffer: mockOffer,
          nearbyOffers: [],
          reviews: [],
          isOfferDataLoading: false,
          isOfferNotFound: false,
          isReviewPosting: false,
        },
      })
    );

    const bookmarkButton = container.querySelector('.offer__bookmark-button') as HTMLButtonElement;
    await userEvent.click(bookmarkButton);

    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('should display singular labels and total reviews count when reviews exceed 10', () => {
    const singleBedroomOffer = makeFakeOffer({
      id: 'offer-1',
      type: 'room',
      bedrooms: 1,
      maxAdults: 1,
    });
    const twelveReviews = Array.from({length: 12}, () => makeFakeReview());

    renderOfferPage(
      makeFakeStore({
        [NameSpace.Offer]: {
          currentOffer: singleBedroomOffer,
          nearbyOffers: [],
          reviews: twelveReviews,
          isOfferDataLoading: false,
          isOfferNotFound: false,
          isReviewPosting: false,
        },
      })
    );

    expect(screen.getByText('Room')).toBeInTheDocument();
    expect(screen.getByText('1 Bedroom')).toBeInTheDocument();
    expect(screen.getByText('Max 1 adult')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').filter((item) => item.classList.contains('reviews__item'))).toHaveLength(10);
  });
});
