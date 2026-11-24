import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import client from './client';
import { getLocalizedMessage } from './client/locale-messages';
import { GiftUnavailableError } from './client/reservations-client';
import { queryKeys } from './query-keys';

import { Gift, Reservation, ReserveGiftValues } from 'types/gifts';

const NO_RESERVATIONS: Record<string, Reservation> = {};

export const useReserveGiftMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, { gift: Gift; values: ReserveGiftValues }>({
    mutationFn: ({ gift, values }) => client.reservations.reserve(gift.id, values),
    meta: { suppressErrorToast: true },
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.gifts.all })
  });
};

export const isGiftUnavailable = (error: unknown): error is GiftUnavailableError => error instanceof GiftUnavailableError;

export function useReservations() {
  const { data, isLoading, error, refetch } = useQuery<Record<string, Reservation>, Error>({
    queryKey: queryKeys.reservations.list(),
    queryFn: () => client.reservations.all()
  });

  return { reservations: data ?? NO_RESERVATIONS, isLoading, error, refetch };
}

export const useReleaseReservationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, { id: string }>({
    mutationFn: ({ id }) => client.reservations.release(id),
    meta: { errorMessage: getLocalizedMessage('toast.reservations.releaseError') },
    onSuccess: () => {
      toast.success(getLocalizedMessage('toast.reservations.releaseSuccess'));
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.gifts.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.reservations.all });
    }
  });
};
