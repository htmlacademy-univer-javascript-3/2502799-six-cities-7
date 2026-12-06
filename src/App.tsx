import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Main from './pages/main/main.tsx';
import Favorites from './pages/favorites/favorites.tsx';
import NotFound from './pages/not-found/not-found.tsx';
import PrivateRoute from './components/private-route.tsx';
import Spinner from './components/spinner/spinner.tsx';
import {AppRoute, AuthorizationStatus} from './const.ts';
import Login from './pages/login/login.tsx';
import Offer from './pages/offer/offer.tsx';
import {useAppSelector} from './hooks/index.ts';
import {getOffersDataLoadingStatus} from './store/offers-data/selectors.ts';
import {getAuthorizationStatus} from './store/user-process/selectors.ts';

function App(): JSX.Element {
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const isOffersDataLoading = useAppSelector(getOffersDataLoadingStatus);

  if (authorizationStatus === AuthorizationStatus.Unknown || isOffersDataLoading) {
    return <Spinner />;
  }

  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}

export default App;
