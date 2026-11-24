import Box from '@mui/material/Box';

import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';
import { FIREBASE_USE_EMULATOR } from 'config';

const environment = FIREBASE_USE_EMULATOR ? 'sandbox' : import.meta.env.DEV ? 'live' : null;

export default function EnvironmentBanner() {
  if (!environment) return null;

  return (
    <Box
      role="status"
      data-environment={environment}
      sx={{
        flexShrink: 0,
        px: 2,
        py: '6px',
        textAlign: 'center',
        fontSize: '0.8125rem',
        fontWeight: 500,
        lineHeight: 1.4,
        bgcolor: environment === 'live' ? 'warning.dark' : 'secondary.main',
        color: 'common.white'
      }}
    >
      <SafeFormattedMessage id={`admin.env.${environment}`} />
    </Box>
  );
}
