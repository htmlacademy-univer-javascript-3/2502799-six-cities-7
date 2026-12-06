import {useCallback, useMemo, useState} from 'react';
import {CITIES, SortType} from '../../const.ts';
import {CityName, SortOption} from '../../types/offer.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {changeCity} from '../../store/offers-data/offers-data.ts';
import {getCity, getOffersByCity} from '../../store/offers-data/selectors.ts';
import {sortOffers} from '../../utils.ts';
import Header from '../../components/header/header.tsx';
import CitiesList from '../../components/cities-list/cities-list.tsx';
import SortingOptions from '../../components/sorting-options/sorting-options.tsx';
import OffersList from '../../components/offers-list/offers-list.tsx';
import Map from '../../components/map/map.tsx';

function Main(): JSX.Element {
  const dispatch = useAppDispatch();
  const currentCity = useAppSelector(getCity);
  const filteredOffers = useAppSelector(getOffersByCity);

  const [currentSort, setCurrentSort] = useState<SortOption>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);

  const sortedOffers = useMemo(
    () => sortOffers(filteredOffers, currentSort),
    [filteredOffers, currentSort]
  );

  const isEmpty = filteredOffers.length === 0;

  const handleCityChange = useCallback((city: CityName) => {
    dispatch(changeCity(city));
    setCurrentSort(SortType.Popular);
    setActiveOfferId(null);
  }, [dispatch]);

  const handleSortChange = useCallback((sortType: SortOption) => {
    setCurrentSort(sortType);
  }, []);

  const handleCardHover = useCallback((offerId: string | null) => {
    setActiveOfferId(offerId);
  }, []);

  return (
    <div className="page page--gray page--main">
      <Header isMainPage />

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
