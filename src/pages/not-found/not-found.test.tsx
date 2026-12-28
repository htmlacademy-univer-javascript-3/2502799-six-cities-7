import {configureMockStore} from '@jedmao/redux-mock-store';
import {Action} from '@reduxjs/toolkit';
import {render, screen} from '@testing-library/react';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import {AppRoute} from '../../const.ts';
import {makeFakeStore} from '../../test-utils/mocks.ts';
import {State} from '../../types/state.ts';
import NotFound from './not-found.tsx';

describe('Page: NotFound', () => {
  const mockStoreCreator = configureMockStore<State, Action<string>>();

  it('should render 404 heading, description, and link to main page', () => {
    const store = mockStoreCreator(makeFakeStore());

    render(
      <Provider store={store}>
        <MemoryRouter>
          <NotFound />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Страница не найдена')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Вернуться на главную'})).toHaveAttribute(
      'href',
      AppRoute.Main
    );
  });
});
