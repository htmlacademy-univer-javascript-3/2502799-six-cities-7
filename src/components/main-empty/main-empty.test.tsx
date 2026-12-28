import {render, screen} from '@testing-library/react';
import MainEmpty from './main-empty.tsx';

describe('Component: MainEmpty', () => {
  it('should render correctly with current city name', () => {
    render(<MainEmpty currentCity="Dusseldorf" />);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
    expect(
      screen.getByText('We could not find any property available at the moment in Dusseldorf')
    ).toBeInTheDocument();
  });
});
