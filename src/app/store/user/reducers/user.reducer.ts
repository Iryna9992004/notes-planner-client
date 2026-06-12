import {
  createAction,
  createFeatureSelector,
  createReducer,
  createSelector,
  on,
  props,
} from '@ngrx/store';

export interface UserI {
  email: string;
}

export interface UserState {
  user: UserI | null;
}

export const initialState: UserState = {
  user: null,
};

export const setUser = createAction('[USER] Set user', props<{ email: string }>());
export const deleteUser = createAction('[USER] Delete user');

export const userReducer = createReducer(
  initialState,
  on(setUser, (state, action) => ({
    ...state,
    user: {
      email: action.email,
    },
  })),
  on(deleteUser, state => ({
    ...state,
    user: null,
  })),
);

export const selectUserFeatured = createFeatureSelector<UserState>('user');

export const selectUser = createSelector(selectUserFeatured, state => {
  return state.user;
});
