import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Main from './pages/main/main.tsx';
import Favorites from './pages/favorites/favorites.tsx';
import NotFound from './pages/not-found/not-found.tsx';
import PrivateRoute from './components/private-route.tsx';
import {AppRoute, AuthorizationStatus} from './const.ts';
import Login from './pages/login/login.tsx';
import {Reviews} from './types/review.ts';
import Offer from './pages/offer/offer.tsx';

type AppProps = {
  reviews?: Reviews;
};

function App({reviews}: AppProps): JSX.Element {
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
            <PrivateRoute authorizationStatus={AuthorizationStatus.Auth}>
              <Favorites />
            </PrivateRoute>
          }
        />
        <Route
          path={AppRoute.Offer}
          element={<Offer reviews={reviews} />}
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
