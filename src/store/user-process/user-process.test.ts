import {AuthorizationStatus} from '../../const.ts';
import {makeFakeUser} from '../../test-utils/mocks.ts';
import {checkAuthAction, loginAction, logoutAction} from '../api-actions.ts';
import {userProcess} from './user-process.ts';

describe('UserProcess Slice', () => {
  const initialState = {
    authorizationStatus: AuthorizationStatus.Unknown,
    user: null,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {type: ''};
    const result = userProcess.reducer(initialState, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return default initial state with empty action and undefined state', () => {
    const emptyAction = {type: ''};
    const result = userProcess.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should set "Auth" and user with "checkAuthAction.fulfilled"', () => {
    const fakeUser = makeFakeUser();
    const result = userProcess.reducer(
      initialState,
      checkAuthAction.fulfilled(fakeUser, '', undefined)
    );

    expect(result.authorizationStatus).toBe(AuthorizationStatus.Auth);
    expect(result.user).toEqual(fakeUser);
  });

  it('should set "NoAuth" and clear user with "checkAuthAction.rejected"', () => {
    const result = userProcess.reducer(
      {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeUser()},
      checkAuthAction.rejected(null, '', undefined)
    );

    expect(result.authorizationStatus).toBe(AuthorizationStatus.NoAuth);
    expect(result.user).toBeNull();
  });

  it('should set "Auth" and user with "loginAction.fulfilled"', () => {
    const fakeUser = makeFakeUser();
    const result = userProcess.reducer(
      initialState,
      loginAction.fulfilled(fakeUser, '', {email: fakeUser.email, password: 'password1'})
    );

    expect(result.authorizationStatus).toBe(AuthorizationStatus.Auth);
    expect(result.user).toEqual(fakeUser);
  });

  it('should set "NoAuth" and clear user with "loginAction.rejected"', () => {
    const result = userProcess.reducer(
      {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeUser()},
      loginAction.rejected(null, '', {email: 'test@mail.com', password: 'wrong'})
    );

    expect(result.authorizationStatus).toBe(AuthorizationStatus.NoAuth);
    expect(result.user).toBeNull();
  });

  it('should set "NoAuth" and clear user with "logoutAction.fulfilled"', () => {
    const result = userProcess.reducer(
      {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeUser()},
      logoutAction.fulfilled(undefined, '', undefined)
    );

    expect(result.authorizationStatus).toBe(AuthorizationStatus.NoAuth);
    expect(result.user).toBeNull();
  });
});
