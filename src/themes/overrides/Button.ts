import { alpha, Theme } from '@mui/material/styles';

export default function Button(theme: Theme) {
  const { palette } = theme.vars;
  const focusRing = { outline: `2px solid ${palette.secondary.main}`, outlineOffset: 2 };

  return {
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: '16px 32px',
          gap: 8,
          boxShadow: 'none',
          whiteSpace: 'nowrap',
          '&:focus-visible': focusRing
        },
        sizeSmall: { padding: '12px 32px', fontSize: theme.typography.button.fontSize },
        outlined: { borderWidth: 1, '&:hover': { borderWidth: 1 } }
      },
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: { '&:hover': { backgroundColor: palette.primary.dark } }
        },
        {
          props: { variant: 'contained', color: 'light' },
          style: { '&:hover': { backgroundColor: palette.background.soft } }
        },
        {
          props: { variant: 'outlined', color: 'primary' },
          style: {
            borderColor: palette.primary.main,
            '&:hover': { borderColor: palette.primary.main, backgroundColor: alpha(theme.palette.primary.main, 0.06) }
          }
        },
        {
          props: { variant: 'outlined', color: 'light' },
          style: {
            color: palette.light.main,
            borderColor: palette.light.main,
            '&:hover': { borderColor: palette.light.main, backgroundColor: alpha(theme.palette.light.main, 0.12) }
          }
        }
      ]
    }
  };
}
