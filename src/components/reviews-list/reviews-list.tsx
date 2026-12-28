import {memo} from 'react';
import Review from '../review/review.tsx';
import {Reviews} from '../../types/review.ts';

type ReviewsListProps = {
  reviews: Reviews;
  totalCount?: number;
};

function ReviewsListComponent({reviews, totalCount}: ReviewsListProps): JSX.Element {
  return (
    <>
      <h2 className="reviews__title">
        Reviews &middot; <span className="reviews__amount">{totalCount ?? reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <Review key={review.id} review={review} />
        ))}
      </ul>
    </>
  );
}

const ReviewsList = memo(ReviewsListComponent);

export default ReviewsList;
