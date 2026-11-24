import { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useIntl } from 'react-intl';

import Photo from 'components/@extended/Photo';
import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';
import { useConfirm } from 'components/modal/useConfirm';
import { ROUTES } from 'constants/routes';
import { useReleaseReservationMutation } from 'framework/rest/reservations';
import { formatWhatsapp } from 'sections/gifts/ReserveGiftForm.schema';
import { buildWhatsappUrl } from 'utils/links';

import { Gift, Reservation } from 'types/gifts';

interface GiftDetailsDialogProps {
  gift: Gift | null;
  reservation?: Reservation;
  reserved: boolean;
  open: boolean;
  onClose: () => void;
  onExited: () => void;
  onDelete: (gift: Gift) => void;
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack sx={{ gap: '2px', minWidth: 0 }}>
      <Typography variant="subtitle2" component="p" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
      <Typography component="div" sx={{ overflowWrap: 'anywhere' }}>
        {children}
      </Typography>
    </Stack>
  );
}

export default function GiftDetailsDialog({ gift, reservation, reserved, open, onClose, onExited, onDelete }: GiftDetailsDialogProps) {
  const intl = useIntl();
  const confirm = useConfirm();
  const release = useReleaseReservationMutation();
  const formatDate = (value: number) => intl.formatDate(value, { dateStyle: 'long', timeStyle: 'short' });

  const handleRelease = async () => {
    if (!gift) return;

    const confirmed = await confirm({
      title: intl.formatMessage({ id: 'admin.reservation.release.title' }),
      message: intl.formatMessage({ id: 'admin.reservation.release.message' }, { gift: gift.name }),
      confirmText: intl.formatMessage({ id: 'admin.reservation.release' }),
      confirmColor: 'error'
    });
    if (!confirmed) return;

    release.mutate({ id: gift.id }, { onSuccess: onClose });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="gift-details-title"
      slotProps={{ transition: { onExited } }}
    >
      <DialogTitle id="gift-details-title" component="div" sx={{ pb: 0.5 }}>
        <Typography
          variant="h4"
          component="h2"
          sx={{ fontSize: { xs: '1.75rem', md: '1.75rem' }, lineHeight: 1.211, overflowWrap: 'anywhere' }}
        >
          {gift?.name}
        </Typography>
      </DialogTitle>

      {gift && (
        <DialogContent>
          <Stack sx={{ gap: 2.5, pt: 1.5 }}>
            <Stack direction="row" sx={{ alignItems: 'center', gap: 2 }}>
              <Photo src={gift.image} alt="" iconSize={32} sx={{ width: 96, height: 96, flexShrink: 0, borderRadius: '14px' }} />
              <Stack sx={{ gap: 1, minWidth: 0 }}>
                <Typography sx={{ color: 'primary.main', fontWeight: 500, fontSize: '1.125rem' }}>
                  {intl.formatNumber(gift.price, { style: 'currency', currency: 'BRL' })}
                </Typography>
                <Box>
                  <Chip
                    size="small"
                    variant={reserved ? 'filled' : 'outlined'}
                    color={reserved ? 'secondary' : 'default'}
                    label={intl.formatMessage({ id: reserved ? 'admin.gifts.status.reserved' : 'admin.gifts.status.available' })}
                  />
                </Box>
              </Stack>
            </Stack>

            <Detail label={intl.formatMessage({ id: 'admin.details.store' })}>
              <Link href={gift.url} target="_blank" rel="noopener noreferrer">
                {gift.url}
              </Link>
            </Detail>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' }, gap: 2 }}>
              <Detail label={intl.formatMessage({ id: 'admin.details.order' })}>{gift.order}</Detail>
              <Detail label={intl.formatMessage({ id: 'admin.details.createdAt' })}>{formatDate(gift.createdAt)}</Detail>
              <Detail label={intl.formatMessage({ id: 'admin.details.updatedAt' })}>{formatDate(gift.updatedAt)}</Detail>
            </Box>

            <Divider />

            <Typography variant="h5" component="h3" sx={{ fontSize: '1.375rem', lineHeight: 1.211 }}>
              <SafeFormattedMessage id="admin.reservation.title" />
            </Typography>

            {!reserved && (
              <Typography sx={{ color: 'text.secondary' }}>
                <SafeFormattedMessage id="admin.details.noReservation" />
              </Typography>
            )}

            {reserved && !reservation && (
              <Typography sx={{ color: 'text.secondary' }}>
                <SafeFormattedMessage id="admin.reservation.noData" />
              </Typography>
            )}

            {reservation && (
              <Stack sx={{ gap: 2.5 }}>
                <Detail label={intl.formatMessage({ id: 'admin.reservation.name' })}>
                  {reservation.name}
                  {reservation.anonymous && (
                    <Typography variant="body2" sx={{ color: 'text.secondary', pt: '2px' }}>
                      <SafeFormattedMessage id="admin.reservation.anonymous" />
                    </Typography>
                  )}
                </Detail>
                <Detail label={intl.formatMessage({ id: 'admin.reservation.whatsapp' })}>
                  <Link href={buildWhatsappUrl(`55${reservation.whatsapp}`)} target="_blank" rel="noopener noreferrer">
                    {formatWhatsapp(reservation.whatsapp)}
                  </Link>{' '}
                  <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
                    · <SafeFormattedMessage id="admin.reservation.whatsapp.open" />
                  </Typography>
                </Detail>
                {reservation.email && (
                  <Detail label={intl.formatMessage({ id: 'admin.reservation.email' })}>
                    <Link href={`mailto:${reservation.email}`}>{reservation.email}</Link>
                  </Detail>
                )}
                <Detail label={intl.formatMessage({ id: 'admin.reservation.message' })}>
                  {reservation.message ? (
                    <Typography component="span" sx={{ whiteSpace: 'pre-wrap' }}>
                      {reservation.message}
                    </Typography>
                  ) : (
                    <Typography component="span" sx={{ color: 'text.secondary' }}>
                      <SafeFormattedMessage id="admin.reservation.noMessage" />
                    </Typography>
                  )}
                </Detail>
                <Detail label={intl.formatMessage({ id: 'admin.reservation.date' })}>{formatDate(reservation.createdAt)}</Detail>
              </Stack>
            )}
          </Stack>
        </DialogContent>
      )}

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1, flexWrap: 'wrap' }}>
        {gift && (
          <Button
            variant="text"
            color="error"
            disabled={release.isPending}
            onClick={() => {
              onClose();
              onDelete(gift);
            }}
            sx={{ mr: 'auto' }}
          >
            <SafeFormattedMessage id="admin.details.delete" />
          </Button>
        )}
        {reserved && (
          <Button variant="outlined" color="error" onClick={handleRelease} loading={release.isPending}>
            <SafeFormattedMessage id="admin.reservation.release" />
          </Button>
        )}
        {gift && (
          <Button component={RouterLink} to={ROUTES.ADMIN.giftEdit(gift.id)} variant="outlined" disabled={release.isPending}>
            <SafeFormattedMessage id="admin.details.edit" />
          </Button>
        )}
        <Button variant="contained" onClick={onClose} disabled={release.isPending}>
          <SafeFormattedMessage id="admin.reservation.close" />
        </Button>
      </DialogActions>
    </Dialog>
  );
}
