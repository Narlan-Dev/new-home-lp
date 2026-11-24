import { SxProps, Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useIntl } from 'react-intl';

import Photo from 'components/@extended/Photo';
import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';

import { Gift } from 'types/gifts';

interface GiftCardProps {
  gift: Gift;
  onReserve: (gift: Gift) => void;
}

export const giftCardSx = {
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: '16px'
} satisfies SxProps<Theme>;

const availableSx = {
  cursor: 'pointer',
  transition: 'transform 250ms ease, box-shadow 250ms ease, border-color 250ms ease',
  '&:hover': { transform: 'translateY(-4px)', borderColor: 'primary.light', boxShadow: '0 12px 28px -12px rgba(47, 40, 39, 0.2)' },
  '@media (prefers-reduced-motion: reduce)': { '&:hover': { transform: 'none' } }
} satisfies SxProps<Theme>;

const reservedSx = {
  bgcolor: 'background.soft',
  '& h3': { color: 'text.disabled' }
} satisfies SxProps<Theme>;

export default function GiftCard({ gift, onReserve }: GiftCardProps) {
  const intl = useIntl();

  return (
    <Box
      component="article"
      onClick={gift.reserved ? undefined : () => onReserve(gift)}
      aria-disabled={gift.reserved || undefined}
      sx={[giftCardSx, gift.reserved ? reservedSx : availableSx]}
    >
      <Box sx={{ position: 'relative', flexShrink: 0 }}>
        <Photo src={gift.image} alt={gift.name} sx={{ height: 220, ...(gift.reserved && { opacity: 0.45, filter: 'grayscale(0.85)' }) }} />
        {gift.reserved && (
          <Box
            component="span"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              px: 1.5,
              py: '4px',
              borderRadius: 999,
              bgcolor: 'primary.main',
              color: 'common.white',
              fontSize: '0.8125rem',
              fontWeight: 500,
              lineHeight: 1.302
            }}
          >
            <SafeFormattedMessage id="landing.gifts.reserved" />
          </Box>
        )}
      </Box>

      <Stack sx={{ flex: 1, gap: '6px', p: { xs: '14px', md: 2.5 } }}>
        <Typography
          variant="h5"
          component="h3"
          sx={{ fontSize: { xs: '1.3125rem', md: '1.625rem' }, lineHeight: 1.05, overflowWrap: 'anywhere' }}
        >
          {gift.name}
        </Typography>
        <Typography
          sx={{
            color: gift.reserved ? 'text.disabled' : 'primary.main',
            fontWeight: 500,
            fontSize: { xs: '0.9375rem', md: '1rem' },
            lineHeight: 1.302
          }}
        >
          {intl.formatNumber(gift.price, { style: 'currency', currency: 'BRL' })}
        </Typography>

        <Stack sx={{ mt: 'auto', pt: '14px', gap: 1 }}>
          <Button size="small" variant="contained" fullWidth disabled={gift.reserved}>
            <SafeFormattedMessage id={gift.reserved ? 'landing.gifts.cta.unavailable' : 'landing.gifts.cta.reserve'} />
          </Button>
          {gift.reserved ? (
            <Button size="small" variant="outlined" fullWidth disabled>
              <SafeFormattedMessage id="landing.gifts.cta.view" />
            </Button>
          ) : (
            <Button
              size="small"
              variant="outlined"
              fullWidth
              href={gift.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              <SafeFormattedMessage id="landing.gifts.cta.view" />
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
