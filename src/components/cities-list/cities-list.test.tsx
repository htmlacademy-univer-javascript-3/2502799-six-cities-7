import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  it('should call onCityChange with selected city when user clicks city tab', async () => {
    const handleCityChange = vi.fn();

    render(
      <MemoryRouter>
        <CitiesList
          cities={CITIES}
          currentCity="Paris"
          onCityChange={handleCityChange}
        />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText('Amsterdam'));

    expect(handleCityChange).toHaveBeenCalledTimes(1);
    expect(handleCityChange).toHaveBeenCalledWith('Amsterdam');
  });
});
