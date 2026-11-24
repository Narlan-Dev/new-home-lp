import { lazy, ReactNode, Suspense, useState } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { getApiErrorCode, showApiErrorToast } from './error-utils';
import { getLocalizedMessage } from './locale-messages';

const ReactQueryDevtools = import.meta.env.DEV
  ? lazy(() => import('@tanstack/react-query-devtools').then((module) => ({ default: module.ReactQueryDevtools })))
  : null;

const shouldRetry = (failureCount: number, error: Error) => {
  const code = getApiErrorCode(error);
  return code !== 'permission-denied' && code !== 'not-found' && code !== 'config' && failureCount < 1;
};

interface QueryProviderProps {
  children: ReactNode;
}

export default function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: shouldRetry
          },
          mutations: {
            onError: (error, _variables, _onMutateResult, context) => {
              if (context.meta?.suppressErrorToast) return;
              showApiErrorToast(error, context.meta?.errorMessage ?? getLocalizedMessage('error.generic'));
            }
          }
        }
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {ReactQueryDevtools && (
        <Suspense fallback={null}>
          <ReactQueryDevtools initialIsOpen={false} />
        </Suspense>
      )}
    </QueryClientProvider>
  );
}
