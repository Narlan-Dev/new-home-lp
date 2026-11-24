import { alpha, Theme } from '@mui/material/styles';

export const onDark = (theme: Theme, opacity: number) => alpha(theme.palette.common.white, opacity);

export const overlay = (theme: Theme, opacity: number) => alpha(theme.palette.common.overlay, opacity);
