import { Outlet } from 'react-router';

import Box from '@mui/material/Box';

import ConfirmProvider from 'components/modal/ConfirmProvider';
import EnvironmentBanner from 'components/pages/EnvironmentBanner';
import AuthProvider from 'contexts/auth/AuthProvider';

export default function AdminRoot() {
  return (
    <AuthProvider>
      <ConfirmProvider>
        <meta name="robots" content="noindex" />
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <EnvironmentBanner />
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Outlet />
          </Box>
        </Box>
      </ConfirmProvider>
    </AuthProvider>
  );
}
