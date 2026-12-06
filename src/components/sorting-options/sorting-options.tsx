import {memo, useCallback, useState} from 'react';
import {SortType} from '../../const.ts';
import {SortOption} from '../../types/offer.ts';

type SortingOptionsProps = {
  currentSort: SortOption;
  onSortChange: (sortType: SortOption) => void;
};

const SORT_OPTIONS: SortOption[] = Object.values(SortType);

function SortingOptionsComponent({currentSort, onSortChange}: SortingOptionsProps): JSX.Element {
  const [isOpened, setIsOpened] = useState(false);

  const handleToggleClick = useCallback(() => {
    setIsOpened((previousState) => !previousState);
  }, []);

  const handleOptionClick = (option: SortOption) => () => {
    onSortChange(option);
    setIsOpened(false);
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={handleToggleClick}
      >
        {currentSort}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul
        className={`places__options places__options--custom ${
          isOpened ? 'places__options--opened' : ''
        }`}
      >
        {SORT_OPTIONS.map((option) => (
          <li
            key={option}
            className={`places__option ${
              option === currentSort ? 'places__option--active' : ''
            }`}
            tabIndex={0}
            onClick={handleOptionClick(option)}
          >
            {option}
          </li>
        ))}
      </ul>
    </form>
  );
}

const SortingOptions = memo(SortingOptionsComponent);

export default SortingOptions;
