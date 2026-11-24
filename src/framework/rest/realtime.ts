import { useEffect } from 'react';

import { QueryKey, useQueryClient } from '@tanstack/react-query';

import client from './client';
import { API_ENDPOINTS } from './client/api-endpoints';
import { subscribe } from './client/stream';
import { queryKeys } from './query-keys';
import useActivity from 'hooks/useActivity';

const IDLE_MS = 10 * 60_000;
const FALLBACK_POLL_MS = 15_000;

function useRealtimeList(path: string, queryKey: QueryKey, toCache: (data: unknown) => unknown) {
  const queryClient = useQueryClient();
  const active = useActivity(IDLE_MS);

  useEffect(() => {
    if (!active) return;

    let pollTimer: ReturnType<typeof setInterval> | undefined;
    const stopPolling = () => {
      clearInterval(pollTimer);
      pollTimer = undefined;
    };

    const unsubscribe = subscribe(path, {
      onData: (data) => queryClient.setQueryData(queryKey, toCache(data)),
      onStatus: (status) => {
        if (status === 'open') stopPolling();
        else if (status === 'error' && !pollTimer)
          pollTimer = setInterval(() => void queryClient.invalidateQueries({ queryKey }), FALLBACK_POLL_MS);
      }
    });

    return () => {
      stopPolling();
      unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, path, queryClient]);
}

type StoredGifts = Parameters<typeof client.gifts.fromRecord>[0];
type StoredReservations = Parameters<typeof client.reservations.fromRecord>[0];

const giftsToCache = (data: unknown) => client.gifts.fromRecord(data as StoredGifts);
const reservationsToCache = (data: unknown) => client.reservations.fromRecord(data as StoredReservations);

export const useRealtimeGifts = () => useRealtimeList(API_ENDPOINTS.GIFTS, queryKeys.gifts.list(), giftsToCache);

export const useRealtimeReservations = () =>
  useRealtimeList(API_ENDPOINTS.RESERVATIONS, queryKeys.reservations.list(), reservationsToCache);
