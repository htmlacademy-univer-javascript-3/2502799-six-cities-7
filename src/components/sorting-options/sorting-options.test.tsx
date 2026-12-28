import {render, screen} from '@testing-library/react';
import {SortType} from '../../const.ts';
import SortingOptions from './sorting-options.tsx';

describe('Component: SortingOptions', () => {
  it('should render caption, active sort option, and all sort options', () => {
    const currentSort = SortType.Popular;

    render(
      <SortingOptions
        currentSort={currentSort}
        onSortChange={() => undefined}
      />
    );

    expect(screen.getByText('Sort by')).toBeInTheDocument();
    expect(screen.getAllByText(currentSort).length).toBeGreaterThanOrEqual(1);

    Object.values(SortType).forEach((option) => {
      expect(screen.getAllByText(option).length).toBeGreaterThanOrEqual(1);
    });
  });
});
