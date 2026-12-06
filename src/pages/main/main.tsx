import {MouseEvent, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, CITIES, SortType} from '../../const.ts';
import {CityName, SortOption} from '../../types/offer.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {changeCity} from '../../store/action.ts';
import {logoutAction} from '../../store/api-actions.ts';
import {
  getAuthorizationStatus,
  getCity,
  getOffers,
  getOffersByCity,
  getUser,
} from '../../store/selectors.ts';
import {sortOffers} from '../../utils.ts';
import CitiesList from '../../components/cities-list/cities-list.tsx';
import SortingOptions from '../../components/sorting-options/sorting-options.tsx';
import OffersList from '../../components/offers-list/offers-list.tsx';
import Map from '../../components/map/map.tsx';

function Main(): JSX.Element {
  const dispatch = useAppDispatch();
  const currentCity = useAppSelector(getCity);
  const allOffers = useAppSelector(getOffers);
  const filteredOffers = useAppSelector(getOffersByCity);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUser);
  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;

  const [currentSort, setCurrentSort] = useState<SortOption>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);

  const sortedOffers = useMemo(
    () => sortOffers(filteredOffers, currentSort),
    [filteredOffers, currentSort]
  );

  const favoriteCount = allOffers.filter((offer) => offer.isFavorite).length;
  const isEmpty = filteredOffers.length === 0;

  const handleCityChange = (city: CityName) => {
    dispatch(changeCity(city));
    setCurrentSort(SortType.Popular);
    setActiveOfferId(null);
  };

  const handleSortChange = (sortType: SortOption) => {
    setCurrentSort(sortType);
  };

  const handleCardHover = (offerId: string | null) => {
    setActiveOfferId(offerId);
  };

  const handleSignOutClick = (evt: MouseEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    dispatch(logoutAction());
  };

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to={AppRoute.Main}>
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

      <main className={`page__main page__main--index ${isEmpty ? 'page__main--index-empty' : ''}`}>
        <h1 className="visually-hidden">Cities</h1>
        <CitiesList
          cities={CITIES}
          currentCity={currentCity}
          onCityChange={handleCityChange}
        />
        <div className="cities">
          {isEmpty ? (
            <div className="cities__places-container cities__places-container--empty container">
              <section className="cities__no-places">
                <div className="cities__status-wrapper tabs__content">
                  <b className="cities__status">No places to stay available</b>
                  <p className="cities__status-description">
                    We could not find any property available at the moment in {currentCity}
                  </p>
                </div>
              </section>
              <div className="cities__right-section"></div>
            </div>
          ) : (
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">
                  {filteredOffers.length} {filteredOffers.length === 1 ? 'place' : 'places'} to stay in {currentCity}
                </b>
                <SortingOptions
                  currentSort={currentSort}
                  onSortChange={handleSortChange}
                />
                <OffersList
                  offers={sortedOffers}
                  onCardHover={handleCardHover}
                />
              </section>
              <div className="cities__right-section">
                <section className="cities__map map">
                  <Map
                    city={filteredOffers[0].city}
                    offers={filteredOffers}
                    activeOfferId={activeOfferId}
                  />
                </section>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Main;
