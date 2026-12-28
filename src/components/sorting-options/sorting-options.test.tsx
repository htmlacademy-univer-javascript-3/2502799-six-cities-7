import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  it('should open options menu, call onSortChange, and close menu on selection', async () => {
    const handleSortChange = vi.fn();
    const {container} = render(
      <SortingOptions
        currentSort={SortType.Popular}
        onSortChange={handleSortChange}
      />
    );

    const toggleElement = container.querySelector('.places__sorting-type') as HTMLElement;
    const optionsList = container.querySelector('.places__options') as HTMLElement;

    expect(optionsList).not.toHaveClass('places__options--opened');

    await userEvent.click(toggleElement);
    expect(optionsList).toHaveClass('places__options--opened');

    await userEvent.click(screen.getByText(SortType.PriceLowToHigh));
    expect(handleSortChange).toHaveBeenCalledTimes(1);
    expect(handleSortChange).toHaveBeenCalledWith(SortType.PriceLowToHigh);
    expect(optionsList).not.toHaveClass('places__options--opened');
  });
});
