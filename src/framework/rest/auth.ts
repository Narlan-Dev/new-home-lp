import { useCallback } from 'react';

import { useMutation } from '@tanstack/react-query';

import client from './client';
import { getFirebaseAuth } from './client/firebase';
import { ApiError } from './client/http-client';

import { LoginInput } from 'types/auth';

export class NotAdminError extends Error {
  constructor() {
    super('Conta sem acesso de administrador');
    this.name = 'NotAdminError';
  }
}

const LOGIN_ERROR_MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'admin.login.error.invalidCredentials',
  'auth/invalid-email': 'admin.login.error.invalidCredentials',
  'auth/user-not-found': 'admin.login.error.invalidCredentials',
  'auth/wrong-password': 'admin.login.error.invalidCredentials',
  'auth/too-many-requests': 'admin.login.error.tooManyRequests',
  'auth/user-disabled': 'admin.login.error.disabled',
  'auth/network-request-failed': 'error.network'
};

export function getLoginErrorMessageId(error: unknown): string {
  if (error instanceof NotAdminError) return 'admin.login.error.forbidden';
  if (error instanceof ApiError) return error.code === 'network' ? 'error.network' : 'admin.login.error.generic';

  const code = typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string' ? error.code : undefined;
  return (code && LOGIN_ERROR_MESSAGES[code]) || 'admin.login.error.generic';
}

export const useLoginMutation = () =>
  useMutation<void, Error, LoginInput>({
    mutationFn: async ({ email, password }) => {
      const [auth, { signInWithEmailAndPassword, signOut }] = await Promise.all([getFirebaseAuth(), import('firebase/auth')]);
      const { user } = await signInWithEmailAndPassword(auth, email, password);

      let isAdmin = false;
      try {
        isAdmin = await client.admins.isAdmin(user.uid);
      } finally {
        if (!isAdmin) await signOut(auth);
      }
      if (!isAdmin) throw new NotAdminError();
    },
    meta: { suppressErrorToast: true }
  });

export function useLogout() {
  return useCallback(async () => {
    const [auth, { signOut }] = await Promise.all([getFirebaseAuth(), import('firebase/auth')]);
    await signOut(auth);
  }, []);
}
