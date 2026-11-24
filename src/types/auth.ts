import { ReactNode } from 'react';

export interface AuthUser {
  uid: string;
  email: string | null;
}

export interface AuthState {
  isInitialized: boolean;
  user: AuthUser | null;
  isAdmin: boolean;
  hasError: boolean;
}

export interface AuthContextValue extends AuthState {
  retry: () => void;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface GuardProps {
  children: ReactNode;
}
