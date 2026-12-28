import {useCallback} from 'react';
import {Route, Routes} from 'react-router-dom';
import Main from '../../pages/main/main.tsx';
import Favorites from '../../pages/favorites/favorites.tsx';
import NotFound from '../../pages/not-found/not-found.tsx';
import Login from '../../pages/login/login.tsx';
import Offer from '../../pages/offer/offer.tsx';
import PrivateRoute from '../private-route/private-route.tsx';
import Spinner from '../spinner/spinner.tsx';
import ErrorMessage from '../error-message/error-message.tsx';
import {AppRoute, AuthorizationStatus} from '../../const.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {fetchOffersAction} from '../../store/api-actions.ts';
import {
  getOffersDataLoadingStatus,
  getOffersErrorStatus,
} from '../../store/offers-data/selectors.ts';
import {getAuthorizationStatus} from '../../store/user-process/selectors.ts';

function App(): JSX.Element {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const isOffersDataLoading = useAppSelector(getOffersDataLoadingStatus);
  const hasOffersError = useAppSelector(getOffersErrorStatus);

  const handleRetryClick = useCallback(() => {
    dispatch(fetchOffersAction());
  }, [dispatch]);

  if (authorizationStatus === AuthorizationStatus.Unknown || isOffersDataLoading) {
    return <Spinner />;
  }

  if (hasOffersError) {
    return <ErrorMessage onRetry={handleRetryClick} />;
  }

  return (
    <Routes>
      <Route
        path={AppRoute.Main}
        element={<Main />}
      />
      <Route
        path={AppRoute.Favorites}
        element={
          <PrivateRoute>
            <Favorites />
          </PrivateRoute>
        }
      />
      <Route
        path={AppRoute.Offer}
        element={<Offer />}
      />
      <Route
        path={AppRoute.Login}
        element={<Login />}
      />
      <Route
        path={AppRoute.NotFound}
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;
