import {memo, MouseEvent, useCallback} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../../const.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {logoutAction} from '../../store/api-actions.ts';
import {getFavoriteOffersCount} from '../../store/favorites-data/selectors.ts';
import {getAuthorizationStatus, getUser} from '../../store/user-process/selectors.ts';

type HeaderProps = {
  isMainPage?: boolean;
  showNav?: boolean;
};

function HeaderComponent({isMainPage = false, showNav = true}: HeaderProps): JSX.Element {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUser);
  const favoriteCount = useAppSelector(getFavoriteOffersCount);

  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;

  const handleSignOutClick = useCallback((evt: MouseEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    dispatch(logoutAction());
  }, [dispatch]);

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Link
              className={`header__logo-link ${isMainPage ? 'header__logo-link--active' : ''}`}
              to={AppRoute.Main}
            >
              <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41"/>
            </Link>
          </div>
          {showNav && (
            <nav className="header__nav">
              <ul className="header__nav-list">
                {isAuthorized ? (
                  <>
                    <li className="header__nav-item user">
                      <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Favorites}>
                        <div className="header__avatar-wrapper user__avatar-wrapper">
                          {user?.avatarUrl && (
                            <img
                              className="header__avatar user__avatar"
                              src={user.avatarUrl}
                              width="20"
                              height="20"
                              alt={user.name}
                            />
                          )}
                        </div>
                        <span className="header__user-name user__name">{user?.email}</span>
                        <span className="header__favorite-count">{favoriteCount}</span>
                      </Link>
                    </li>
                    <li className="header__nav-item">
                      <Link
                        className="header__nav-link"
                        to={AppRoute.Main}
                        onClick={handleSignOutClick}
                      >
                        <span className="header__signout">Sign out</span>
                      </Link>
                    </li>
                  </>
                ) : (
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Login}>
                      <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

const Header = memo(HeaderComponent);

export default Header;
