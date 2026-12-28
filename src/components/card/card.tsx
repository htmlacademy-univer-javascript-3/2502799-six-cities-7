import {memo} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, FavoriteStatus} from '../../const.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {toggleFavoriteStatusAction} from '../../store/api-actions.ts';
import {getAuthorizationStatus} from '../../store/user-process/selectors.ts';
import {Offer} from '../../types/offer.ts';
import {capitalizeFirstLetter, getRatingWidth} from '../../utils.ts';

type CardVariant = 'cities' | 'favorites' | 'near-places';

type CardProps = {
  offer: Offer;
  variant?: CardVariant;
  onCardMouseEnter?: (id: string) => void;
  onCardMouseLeave?: () => void;
};

const IMAGE_SIZES: Record<CardVariant, {width: number; height: number}> = {
  cities: {width: 260, height: 200},
  'near-places': {width: 260, height: 200},
  favorites: {width: 150, height: 110},
};

function CardComponent({offer, variant = 'cities', onCardMouseEnter, onCardMouseLeave}: CardProps): JSX.Element {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  const {id, title, type, price, previewImage, isFavorite, isPremium, rating} = offer;
  const ratingWidthPercentage = getRatingWidth(rating);
  const offerUrl = `/offer/${id}`;
  const imageSize = IMAGE_SIZES[variant];

  const handleMouseEnter = () => {
    onCardMouseEnter?.(id);
  };

  const handleMouseLeave = () => {
    onCardMouseLeave?.();
  };

  const handleBookmarkClick = () => {
    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);
      return;
    }

    dispatch(
      toggleFavoriteStatusAction({
        offerId: id,
        status: isFavorite ? FavoriteStatus.Remove : FavoriteStatus.Add,
      })
    );
  };

  return (
    <article
      className={`${variant}__card place-card`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={`${variant}__image-wrapper place-card__image-wrapper`}>
        <Link to={offerUrl}>
          <img
            className="place-card__image"
            src={previewImage}
            width={imageSize.width}
            height={imageSize.height}
            style={{height: imageSize.height, objectFit: 'cover'}}
            alt={title}
          />
        </Link>
      </div>
      <div className={`${variant === 'favorites' ? 'favorites__card-info ' : ''}place-card__info`}>
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button
            className={`place-card__bookmark-button button ${
              isFavorite ? 'place-card__bookmark-button--active' : ''
            }`}
            type="button"
            onClick={handleBookmarkClick}
          >
            <svg className="place-card__bookmark-icon" width="18" height="19">
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">
              {isFavorite ? 'In bookmarks' : 'To bookmarks'}
            </span>
          </button>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{width: ratingWidthPercentage}}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={offerUrl}>{title}</Link>
        </h2>
        <p className="place-card__type">{capitalizeFirstLetter(type)}</p>
      </div>
    </article>
  );
}

const Card = memo(CardComponent);

export default Card;
