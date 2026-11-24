import { useState } from 'react';
import { Link as RouterLink } from 'react-router';

import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useIntl } from 'react-intl';

import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';
import ErrorState from 'components/ErrorState';
import Pagination from 'components/Pagination';
import { useConfirm } from 'components/modal/useConfirm';
import { ADMIN_GIFTS_PAGE_SIZE } from 'constants/gifts';
import { ROUTES } from 'constants/routes';
import { useDeleteGiftMutation, useGifts } from 'framework/rest/gifts';
import { useRealtimeGifts, useRealtimeReservations } from 'framework/rest/realtime';
import { useReservations } from 'framework/rest/reservations';
import { pageCountOf, paginate } from 'utils/gifts';
import GiftRow from './GiftRow';
import GiftDetailsDialog from './GiftDetailsDialog';

import { Gift } from 'types/gifts';

import { PlusIcon, SearchIcon } from 'assets/icons';

export default function GiftList() {
  const intl = useIntl();
  const confirm = useConfirm();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [detailsGift, setDetailsGift] = useState<Gift | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { gifts, isLoading, error, isFetching, refetch } = useGifts({ search });
  const { reservations, error: reservationsError } = useReservations();
  useRealtimeGifts();
  useRealtimeReservations();
  const deleteGift = useDeleteGiftMutation();

  const isReserved = (gift: Gift) => gift.reserved === true || gift.id in reservations;
  const reservedCount = gifts.filter(isReserved).length;
  const { page: currentPage, items: visibleGifts } = paginate(gifts, page, ADMIN_GIFTS_PAGE_SIZE);
  const pageCount = pageCountOf(gifts.length, ADMIN_GIFTS_PAGE_SIZE);
  const from = (currentPage - 1) * ADMIN_GIFTS_PAGE_SIZE + 1;
  const to = from + visibleGifts.length - 1;

  const liveDetailsGift = detailsGift ? (gifts.find((gift) => gift.id === detailsGift.id) ?? detailsGift) : null;

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleOpenDetails = (gift: Gift) => {
    setDetailsGift(gift);
    setDetailsOpen(true);
  };

  const deletingId = deleteGift.isPending ? deleteGift.variables.id : undefined;
  const hasSearch = search.trim() !== '';

  const handleDelete = async (gift: Gift) => {
    const confirmed = await confirm({
      title: intl.formatMessage({ id: 'admin.gifts.delete.title' }),
      message: intl.formatMessage({ id: 'admin.gifts.delete.message' }, { name: gift.name }),
      confirmText: intl.formatMessage({ id: 'action.delete' }),
      confirmColor: 'error'
    });

    if (confirmed) deleteGift.mutate({ id: gift.id });
  };

  const addButton = (
    <Button component={RouterLink} to={ROUTES.ADMIN.GIFT_NEW} variant="contained" startIcon={<PlusIcon size={18} />}>
      <SafeFormattedMessage id="admin.gifts.new" />
    </Button>
  );

  let content;
  if (isLoading) {
    content = (
      <Stack aria-hidden="true" sx={{ gap: 1.5 }}>
        {[0, 1, 2].map((row) => (
          <Skeleton key={row} variant="rounded" height={114} sx={{ borderRadius: '16px' }} />
        ))}
      </Stack>
    );
  } else if (error) {
    content = <ErrorState message={<SafeFormattedMessage id="admin.gifts.error" />} retrying={isFetching} onRetry={() => void refetch()} />;
  } else if (gifts.length === 0) {
    content = (
      <Stack
        sx={{
          alignItems: 'center',
          gap: 1.5,
          px: 3,
          py: 8,
          textAlign: 'center',
          bgcolor: 'background.paper',
          border: '1px dashed',
          borderColor: 'divider',
          borderRadius: '16px'
        }}
      >
        <Typography variant="h4" component="p" sx={{ fontSize: { xs: '1.75rem', md: '1.75rem' } }}>
          <SafeFormattedMessage id={hasSearch ? 'admin.gifts.empty.search.title' : 'admin.gifts.empty.title'} />
        </Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: 420 }}>
          {hasSearch ? (
            <SafeFormattedMessage id="admin.gifts.empty.search.description" values={{ search: search.trim() }} />
          ) : (
            <SafeFormattedMessage id="admin.gifts.empty.description" />
          )}
        </Typography>
        {!hasSearch && <Stack sx={{ pt: 1.5 }}>{addButton}</Stack>}
      </Stack>
    );
  } else {
    content = (
      <>
        <Stack component="ul" sx={{ gap: 1.5, m: 0, p: 0, listStyle: 'none' }}>
          {visibleGifts.map((gift) => (
            <GiftRow
              key={gift.id}
              gift={gift}
              reservation={reservations[gift.id]}
              reserved={isReserved(gift)}
              disabled={deletingId === gift.id}
              onDelete={handleDelete}
              onOpen={handleOpenDetails}
            />
          ))}
        </Stack>

        {pageCount > 1 && (
          <Stack sx={{ alignItems: 'center', gap: 1.5, pt: 1 }}>
            <Pagination
              page={currentPage}
              pageCount={pageCount}
              onChange={(nextPage) => {
                setPage(nextPage);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <Typography variant="body2" sx={{ color: 'text.secondary' }} aria-live="polite">
              <SafeFormattedMessage id="admin.gifts.pageInfo" values={{ from, to, total: gifts.length }} />
            </Typography>
          </Stack>
        )}
      </>
    );
  }

  return (
    <Stack sx={{ gap: 3 }}>
      <Stack
        sx={{
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2
        }}
      >
        <Stack sx={{ gap: '4px' }}>
          <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2.25rem', md: '2.75rem' }, lineHeight: { xs: 1.1, md: 1.1 } }}>
            <SafeFormattedMessage id="admin.gifts.title" />
          </Typography>
          {!isLoading && !error && (
            <Typography sx={{ color: 'text.secondary' }} aria-live="polite">
              <SafeFormattedMessage id="admin.gifts.count" values={{ count: gifts.length }} />
              {' · '}
              <SafeFormattedMessage id="admin.gifts.count.reserved" values={{ count: reservedCount }} />
            </Typography>
          )}
        </Stack>
        {addButton}
      </Stack>

      <OutlinedInput
        fullWidth
        value={search}
        onChange={(event) => handleSearch(event.target.value)}
        placeholder={intl.formatMessage({ id: 'admin.gifts.search.placeholder' })}
        startAdornment={
          <InputAdornment position="start" sx={{ color: 'text.secondary' }}>
            <SearchIcon size={18} />
          </InputAdornment>
        }
        slotProps={{ input: { 'aria-label': intl.formatMessage({ id: 'admin.gifts.search.label' }), autoComplete: 'off' } }}
        sx={{ maxWidth: { sm: 400 }, bgcolor: 'background.paper' }}
      />

      {reservationsError && (
        <Typography variant="body2" role="alert" sx={{ color: 'error.main' }}>
          <SafeFormattedMessage id="admin.reservations.error" />
        </Typography>
      )}

      {content}

      <GiftDetailsDialog
        key={detailsGift?.id ?? 'none'}
        gift={liveDetailsGift}
        reservation={liveDetailsGift ? reservations[liveDetailsGift.id] : undefined}
        reserved={liveDetailsGift ? isReserved(liveDetailsGift) : false}
        onDelete={handleDelete}
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        onExited={() => setDetailsGift(null)}
      />
    </Stack>
  );
}
