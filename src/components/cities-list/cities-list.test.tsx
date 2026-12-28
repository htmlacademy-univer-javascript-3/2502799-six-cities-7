import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {CITIES} from '../../const.ts';
import CitiesList from './cities-list.tsx';

describe('Component: CitiesList', () => {
  it('should render all cities and highlight the active city', () => {
    const currentCity = 'Amsterdam';

    render(
      <MemoryRouter>
        <CitiesList
          cities={CITIES}
          currentCity={currentCity}
          onCityChange={() => undefined}
        />
      </MemoryRouter>
    );

    CITIES.forEach((cityName) => {
      expect(screen.getByText(cityName)).toBeInTheDocument();
    });

    const activeLink = screen.getByText(currentCity).closest('a');
    expect(activeLink).toHaveClass('tabs__item--active');
  });
});
