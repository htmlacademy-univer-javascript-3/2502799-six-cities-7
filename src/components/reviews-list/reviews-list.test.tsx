import {render, screen} from '@testing-library/react';
import {makeFakeReview} from '../../test-utils/mocks.ts';
import ReviewsList from './reviews-list.tsx';

describe('Component: ReviewsList', () => {
  it('should render heading with count and all review items', () => {
    const fakeReviews = [makeFakeReview(), makeFakeReview()];

    render(<ReviewsList reviews={fakeReviews} />);

    expect(screen.getByText(/Reviews/i)).toBeInTheDocument();
    expect(screen.getByText(String(fakeReviews.length))).toBeInTheDocument();
    fakeReviews.forEach((review) => {
      expect(screen.getByText(review.comment)).toBeInTheDocument();
    });
  });

  it('should display totalCount when provided', () => {
    const fakeReviews = [makeFakeReview()];

    render(<ReviewsList reviews={fakeReviews} totalCount={14} />);

    expect(screen.getByText('14')).toBeInTheDocument();
  });
});
