import {NameSpace} from '../../const.ts';
import {AuthorizationStatusType, UserData} from '../../types/auth.ts';
import {State} from '../../types/state.ts';

export const getAuthorizationStatus = (state: State): AuthorizationStatusType =>
  state[NameSpace.User].authorizationStatus;

export const getUser = (state: State): UserData | null =>
  state[NameSpace.User].user;
