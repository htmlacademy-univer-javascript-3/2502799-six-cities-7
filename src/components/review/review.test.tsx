import {render, screen} from '@testing-library/react';
import {makeFakeReview} from '../../test-utils/mocks.ts';
import {formatReviewDate} from '../../utils.ts';
import Review from './review.tsx';

describe('Component: Review', () => {
  it('should render correctly', () => {
    const fakeReview = makeFakeReview({date: '2023-05-10T12:00:00.000Z'});
    const expectedDate = formatReviewDate(fakeReview.date);

    render(<Review review={fakeReview} />);

    expect(screen.getByText(fakeReview.user.name)).toBeInTheDocument();
    expect(screen.getByText(fakeReview.comment)).toBeInTheDocument();
    expect(screen.getByText(expectedDate)).toBeInTheDocument();
    expect(screen.getByAltText(`${fakeReview.user.name} avatar`)).toBeInTheDocument();
  });
});
