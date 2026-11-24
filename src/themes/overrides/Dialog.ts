import { alpha, Theme } from '@mui/material/styles';

export default function Dialog(theme: Theme) {
  return {
    MuiDialog: {
      styleOverrides: {
        root: { '& .MuiBackdrop-root': { backgroundColor: alpha(theme.palette.common.overlay, 0.62) } },
        paper: { borderRadius: 24, backgroundImage: 'none' },
        paperFullScreen: { borderRadius: 0 }
      }
    }
  };
}
