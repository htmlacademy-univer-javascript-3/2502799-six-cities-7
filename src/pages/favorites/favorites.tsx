import {useEffect, useMemo} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute} from '../../const.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {changeCity} from '../../store/offers-data/offers-data.ts';
import {fetchFavoriteOffersAction} from '../../store/api-actions.ts';
import {
  getFavoriteOffers,
  getFavoritesDataLoadingStatus,
} from '../../store/favorites-data/selectors.ts';
import {CityName} from '../../types/offer.ts';
import Header from '../../components/header/header.tsx';
import Card from '../../components/card/card.tsx';
import Spinner from '../../components/spinner/spinner.tsx';

function Favorites(): JSX.Element {
  const dispatch = useAppDispatch();
  const favoriteOffers = useAppSelector(getFavoriteOffers);
  const isFavoritesDataLoading = useAppSelector(getFavoritesDataLoadingStatus);

  useEffect(() => {
    dispatch(fetchFavoriteOffersAction());
  }, [dispatch]);

  const favoriteCities = useMemo(
    () => Array.from(new Set(favoriteOffers.map((offer) => offer.city.name))),
    [favoriteOffers]
  );

  if (isFavoritesDataLoading) {
    return <Spinner />;
  }

  const isEmpty = favoriteOffers.length === 0;

  const handleCityClick = (cityName: CityName) => () => {
    dispatch(changeCity(cityName));
  };

  return (
    <div className={`page ${isEmpty ? 'page--favorites-empty' : ''}`}>
      <Header />

      <main className={`page__main page__main--favorites ${isEmpty ? 'page__main--favorites-empty' : ''}`}>
        <div className="page__favorites-container container">
          {isEmpty ? (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">
                  Save properties to narrow down search or plan your future trips.
                </p>
              </div>
            </section>
          ) : (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {favoriteCities.map((cityName) => {
                  const cityOffers = favoriteOffers.filter((offer) => offer.city.name === cityName);

                  return (
                    <li key={cityName} className="favorites__locations-items">
                      <div className="favorites__locations locations locations--current">
                        <div className="locations__item">
                          <Link
                            className="locations__item-link"
                            to={AppRoute.Main}
                            onClick={handleCityClick(cityName)}
                          >
                            <span>{cityName}</span>
                          </Link>
                        </div>
                      </div>
                      <div className="favorites__places">
                        {cityOffers.map((offer) => (
                          <Card
                            key={offer.id}
                            offer={offer}
                            variant="favorites"
                          />
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      </main>

      <footer className={`footer${isEmpty ? '' : ' container'}`}>
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width="64" height="33"/>
        </Link>
      </footer>
    </div>
  );
}

export default Favorites;
