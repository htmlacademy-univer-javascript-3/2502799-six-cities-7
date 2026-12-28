import {useEffect, useMemo} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, FavoriteStatus} from '../../const.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {resetOfferData} from '../../store/offer-data/offer-data.ts';
import {fetchOfferDataAction, toggleFavoriteStatusAction} from '../../store/api-actions.ts';
import {
  getCurrentOffer,
  getLimitedNearbyOffers,
  getOfferDataLoadingStatus,
  getOfferNotFoundStatus,
  getReviews,
  getSortedReviews,
} from '../../store/offer-data/selectors.ts';
import {getAuthorizationStatus} from '../../store/user-process/selectors.ts';
import Header from '../../components/header/header.tsx';
import ReviewForm from '../../components/review-form/review-form.tsx';
import ReviewsList from '../../components/reviews-list/reviews-list.tsx';
import OffersList from '../../components/offers-list/offers-list.tsx';
import Map from '../../components/map/map.tsx';
import Spinner from '../../components/spinner/spinner.tsx';
import NotFound from '../not-found/not-found.tsx';
import {capitalizeFirstLetter, getRatingWidth} from '../../utils.ts';

const MAX_OFFER_IMAGES_COUNT = 6;

function Offer(): JSX.Element {
  const {id} = useParams<{id: string}>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const currentOffer = useAppSelector(getCurrentOffer);
  const nearOffers = useAppSelector(getLimitedNearbyOffers);
  const allReviews = useAppSelector(getReviews);
  const sortedReviews = useAppSelector(getSortedReviews);
  const isOfferDataLoading = useAppSelector(getOfferDataLoadingStatus);
  const isOfferNotFound = useAppSelector(getOfferNotFoundStatus);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;

  const mapOffers = useMemo(
    () => (currentOffer ? [...nearOffers, currentOffer] : nearOffers),
    [nearOffers, currentOffer]
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchOfferDataAction(id));
    }

    return () => {
      dispatch(resetOfferData());
    };
  }, [id, dispatch]);

  if (!id || isOfferNotFound) {
    return <NotFound />;
  }

  if (isOfferDataLoading || !currentOffer) {
    return <Spinner />;
  }

  const ratingPercentage = getRatingWidth(currentOffer.rating);
  const images = (currentOffer.images ?? [currentOffer.previewImage]).slice(0, MAX_OFFER_IMAGES_COUNT);
  const goods = currentOffer.goods ?? [];

  const handleBookmarkClick = () => {
    if (!isAuthorized) {
      navigate(AppRoute.Login);
      return;
    }

    dispatch(
      toggleFavoriteStatusAction({
        offerId: currentOffer.id,
        status: currentOffer.isFavorite ? FavoriteStatus.Remove : FavoriteStatus.Add,
      })
    );
  };

  return (
    <div className="page">
      <Header />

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
                  onClick={handleBookmarkClick}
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
                <li className="offer__feature offer__feature--entire">
                  {capitalizeFirstLetter(currentOffer.type)}
                </li>
                {currentOffer.bedrooms !== undefined && (
                  <li className="offer__feature offer__feature--bedrooms">
                    {currentOffer.bedrooms} {currentOffer.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
                  </li>
                )}
                {currentOffer.maxAdults !== undefined && (
                  <li className="offer__feature offer__feature--adults">
                    Max {currentOffer.maxAdults} {currentOffer.maxAdults === 1 ? 'adult' : 'adults'}
                  </li>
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
                <ReviewsList reviews={sortedReviews} totalCount={allReviews.length} />
                {isAuthorized && <ReviewForm offerId={currentOffer.id} />}
              </section>
            </div>
          </div>
          <section className="offer__map map">
            <Map
              city={currentOffer.city}
              offers={mapOffers}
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
