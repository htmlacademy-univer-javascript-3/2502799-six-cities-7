import {memo} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute} from '../../const.ts';
import {CityName} from '../../types/offer.ts';

type CitiesListProps = {
  cities: readonly CityName[];
  currentCity: CityName;
  onCityChange: (city: CityName) => void;
};

function CitiesListComponent({cities, currentCity, onCityChange}: CitiesListProps): JSX.Element {
  const handleCityClick = (city: CityName) => () => {
    onCityChange(city);
  };

  return (
    <div className="tabs">
      <section className="locations container">
        <ul className="locations__list tabs__list">
          {cities.map((cityName) => (
            <li key={cityName} className="locations__item">
              <Link
                className={`locations__item-link tabs__item ${
                  cityName === currentCity ? 'tabs__item--active' : ''
                }`}
                to={AppRoute.Main}
                onClick={handleCityClick(cityName)}
              >
                <span>{cityName}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const CitiesList = memo(CitiesListComponent);

export default CitiesList;
