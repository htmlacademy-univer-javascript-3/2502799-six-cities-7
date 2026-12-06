import {MouseEvent, useEffect} from 'react';
import {Link, useParams} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../../const.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {
  setCurrentOffer,
  setNearbyOffers,
  setOfferNotFoundStatus,
  setReviews,
} from '../../store/action.ts';
import {fetchOfferDataAction, logoutAction} from '../../store/api-actions.ts';
import {
  getAuthorizationStatus,
  getCurrentOffer,
  getNearbyOffers,
  getOfferDataLoadingStatus,
  getOfferNotFoundStatus,
  getOffers,
  getReviews,
  getUser,
} from '../../store/selectors.ts';
import ReviewForm from '../../components/review-form/review-form.tsx';
import ReviewsList from '../../components/reviews-list/reviews-list.tsx';
import OffersList from '../../components/offers-list/offers-list.tsx';
import Map from '../../components/map/map.tsx';
import Spinner from '../../components/spinner/spinner.tsx';
import NotFound from '../not-found/not-found.tsx';
import {getRatingWidth} from '../../utils.ts';

const MAX_NEAR_PLACES_COUNT = 3;
const MAX_OFFER_IMAGES_COUNT = 6;
const MAX_REVIEWS_COUNT = 10;

function Offer(): JSX.Element {
  const {id} = useParams<{id: string}>();
  const dispatch = useAppDispatch();

  const allOffers = useAppSelector(getOffers);
  const currentOffer = useAppSelector(getCurrentOffer);
  const nearbyOffers = useAppSelector(getNearbyOffers);
  const reviews = useAppSelector(getReviews);
  const isOfferDataLoading = useAppSelector(getOfferDataLoadingStatus);
  const isOfferNotFound = useAppSelector(getOfferNotFoundStatus);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUser);

  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;

  useEffect(() => {
    if (id) {
      dispatch(fetchOfferDataAction(id));
    }

    return () => {
      dispatch(setCurrentOffer(null));
      dispatch(setNearbyOffers([]));
      dispatch(setReviews([]));
      dispatch(setOfferNotFoundStatus(false));
    };
  }, [id, dispatch]);

  if (!id || isOfferNotFound) {
    return <NotFound />;
  }

  if (isOfferDataLoading || !currentOffer) {
    return <Spinner />;
  }

  const ratingPercentage = getRatingWidth(currentOffer.rating);
  const favoriteCount = allOffers.filter((offer) => offer.isFavorite).length;
  const images = (currentOffer.images ?? [currentOffer.previewImage]).slice(0, MAX_OFFER_IMAGES_COUNT);
  const goods = currentOffer.goods ?? [];
  const nearOffers = nearbyOffers.slice(0, MAX_NEAR_PLACES_COUNT);
  const sortedReviews = [...reviews]
    .sort((firstReview, secondReview) => new Date(secondReview.date).getTime() - new Date(firstReview.date).getTime())
    .slice(0, MAX_REVIEWS_COUNT);

  const handleSignOutClick = (evt: MouseEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    dispatch(logoutAction());
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to={AppRoute.Main}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41"/>
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                {isAuthorized ? (
                  <>
                    <li className="header__nav-item user">
                      <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Favorites}>
                        <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                        <span className="header__user-name user__name">{user?.email}</span>
                        <span className="header__favorite-count">{favoriteCount}</span>
                      </Link>
                    </li>
                    <li className="header__nav-item">
                      <Link
                        className="header__nav-link"
                        to={AppRoute.Main}
                        onClick={handleSignOutClick}
                      >
                        <span className="header__signout">Sign out</span>
                      </Link>
                    </li>
                  </>
                ) : (
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Login}>
                      <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {images.map((imageSrc) => (
                <div key={imageSrc} className="offer__image-wrapper">
                  <img className="offer__image" src={imageSrc} alt={currentOffer.title}/>
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {currentOffer.isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{currentOffer.title}</h1>
                <button
                  className={`offer__bookmark-button button ${
                    currentOffer.isFavorite ? 'offer__bookmark-button--active' : ''
                  }`}
                  type="button"
                >
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">
                    {currentOffer.isFavorite ? 'In bookmarks' : 'To bookmarks'}
                  </span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{width: ratingPercentage}}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{currentOffer.rating}</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">{currentOffer.type}</li>
                {currentOffer.bedrooms !== undefined && (
                  <li className="offer__feature offer__feature--bedrooms">{currentOffer.bedrooms} Bedrooms</li>
                )}
                {currentOffer.maxAdults !== undefined && (
                  <li className="offer__feature offer__feature--adults">Max {currentOffer.maxAdults} adults</li>
                )}
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{currentOffer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              {goods.length > 0 && (
                <div className="offer__inside">
                  <h2 className="offer__inside-title">What&apos;s inside</h2>
                  <ul className="offer__inside-list">
                    {goods.map((good) => (
                      <li key={good} className="offer__inside-item">{good}</li>
                    ))}
                  </ul>
                </div>
              )}
              {currentOffer.host && (
                <div className="offer__host">
                  <h2 className="offer__host-title">Meet the host</h2>
                  <div className="offer__host-user user">
                    <div
                      className={`offer__avatar-wrapper user__avatar-wrapper ${
                        currentOffer.host.isPro ? 'offer__avatar-wrapper--pro' : ''
                      }`}
                    >
                      <img
                        className="offer__avatar user__avatar"
                        src={currentOffer.host.avatarUrl}
                        width="74"
                        height="74"
                        alt={currentOffer.host.name}
                      />
                    </div>
                    <span className="offer__user-name">{currentOffer.host.name}</span>
                    {currentOffer.host.isPro && (
                      <span className="offer__user-status">Pro</span>
                    )}
                  </div>
                  {currentOffer.description && (
                    <div className="offer__description">
                      <p className="offer__text">{currentOffer.description}</p>
                    </div>
                  )}
                </div>
              )}
              <section className="offer__reviews reviews">
                <ReviewsList reviews={sortedReviews} />
                {isAuthorized && <ReviewForm offerId={currentOffer.id} />}
              </section>
            </div>
          </div>
          <section className="offer__map map">
            <Map
              city={currentOffer.city}
              offers={[...nearOffers, currentOffer]}
              activeOfferId={currentOffer.id}
            />
          </section>
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <OffersList offers={nearOffers} variant="near-places" />
          </section>
        </div>
      </main>
    </div>
  );
}

export default Offer;
