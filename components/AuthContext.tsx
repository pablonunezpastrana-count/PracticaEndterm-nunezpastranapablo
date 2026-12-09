'use client';

import { createContext, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';

export type User = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
};

type AuthAction =
  | { type: 'LOGIN_SUCCESS'; user: User; token: string }
  | { type: 'LOGOUT' };

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { isAuthenticated: true, user: action.user, token: action.token };
    case 'LOGOUT':
      return initialState;
    default:
      return state;
  }
}

export const AuthContext = createContext<{ state: AuthState; dispatch: Dispatch<AuthAction> }>({
  state: initialState,
  dispatch: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  return <AuthContext.Provider value={{ state, dispatch }}>{children}</AuthContext.Provider>;
}
