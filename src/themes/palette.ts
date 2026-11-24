import colors from './theme/default';

export function buildPalette() {
  return {
    mode: 'light' as const,
    common: { black: '#000', white: colors.white, overlay: colors.overlay },
    primary: { main: colors.espresso, contrastText: colors.white },
    secondary: { main: colors.accent, contrastText: colors.white },
    light: { main: colors.white, contrastText: colors.ink },
    text: { primary: colors.ink, secondary: colors.slate, disabled: colors.placeholder },
    divider: colors.divider,
    background: { default: colors.white, paper: colors.white, soft: colors.soft, media: colors.media }
  };
}
