import { ReactNode } from 'react';

import { SxProps, Theme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';

interface ErrorStateProps {
  message: ReactNode;
  onRetry?: () => void;
  retrying?: boolean;
  sx?: SxProps<Theme>;
}

export default function ErrorState({ message, onRetry, retrying = false, sx }: ErrorStateProps) {
  return (
    <Stack role="alert" sx={[{ alignItems: 'center', gap: 2, py: 6, textAlign: 'center' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Typography sx={{ color: 'text.secondary' }}>{message}</Typography>
      {onRetry && (
        <Button variant="outlined" size="small" onClick={onRetry} loading={retrying}>
          <SafeFormattedMessage id="action.retry" />
        </Button>
      )}
    </Stack>
  );
}
