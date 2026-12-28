import {ChangeEvent, FormEvent, useMemo, useState} from 'react';
import {Link, Navigate} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../../const.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/index.ts';
import {changeCity} from '../../store/offers-data/offers-data.ts';
import {loginAction} from '../../store/api-actions.ts';
import {getAuthorizationStatus} from '../../store/user-process/selectors.ts';
import {getRandomCity} from '../../utils.ts';
import Header from '../../components/header/header.tsx';

const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).+$/;

const LoginErrorMessage = {
  InvalidPassword: 'Password must contain at least one letter and one digit.',
  SubmitFailed: 'Failed to sign in. Please check your email and password.',
} as const;

function Login(): JSX.Element {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const randomCity = useMemo(() => getRandomCity(), []);

  if (authorizationStatus === AuthorizationStatus.Auth) {
    return <Navigate to={AppRoute.Main} />;
  }

  const handleEmailChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setEmail(evt.target.value);
  };

  const handlePasswordChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setPassword(evt.target.value);
  };

  const handleFormSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    if (email.trim() === '' || password.trim() === '' || !PASSWORD_REGEX.test(password)) {
      setErrorMessage(LoginErrorMessage.InvalidPassword);
      return;
    }

    setErrorMessage(null);
    dispatch(loginAction({email, password}))
      .unwrap()
      .catch(() => {
        setErrorMessage(LoginErrorMessage.SubmitFailed);
      });
  };

  const handleCityClick = () => {
    dispatch(changeCity(randomCity));
  };

  return (
    <div className="page page--gray page--login">
      <Header showNav={false} />

      <main className="page__main page__main--login">
        <div className="page__login-container container">
          <section className="login">
            <h1 className="login__title">Sign in</h1>
            <form
              className="login__form form"
              action="#"
              method="post"
              onSubmit={handleFormSubmit}
            >
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden" htmlFor="email">E-mail</label>
                <input
                  id="email"
                  className="login__input form__input"
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={email}
                  onChange={handleEmailChange}
                  required
                />
              </div>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden" htmlFor="password">Password</label>
                <input
                  id="password"
                  className="login__input form__input"
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={password}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
              {errorMessage && (
                <p role="alert">
                  {errorMessage}
                </p>
              )}
              <button
                className="login__submit form__submit button"
                type="submit"
              >
                Sign in
              </button>
            </form>
          </section>
          <section className="locations locations--login locations--current">
            <div className="locations__item">
              <Link
                className="locations__item-link"
                to={AppRoute.Main}
                onClick={handleCityClick}
              >
                <span>{randomCity}</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Login;
