import { ReactNode } from 'react';

import { SxProps, Theme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Reveal from 'components/Reveal';

interface SectionHeaderProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  inverted?: boolean;
  descriptionMaxWidth?: { xs: number; md: number };
  titleSx?: SxProps<Theme>;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  inverted = false,
  descriptionMaxWidth = { xs: 330, md: 560 },
  titleSx
}: SectionHeaderProps) {
  return (
    <Stack sx={{ alignItems: 'center', textAlign: 'center', gap: { xs: '14px', md: 2 } }}>
      <Reveal>
        <Typography variant="subtitle2" component="p" sx={{ color: inverted ? 'common.white' : 'secondary.main' }}>
          {eyebrow}
        </Typography>
      </Reveal>
      <Reveal delay={100}>
        <Typography
          variant="h2"
          component="h2"
          sx={[{ maxWidth: 800, color: inverted ? 'common.white' : 'text.primary' }, ...(Array.isArray(titleSx) ? titleSx : [titleSx])]}
        >
          {title}
        </Typography>
      </Reveal>
      {description && (
        <Reveal delay={200}>
          <Typography variant="subtitle1" sx={{ maxWidth: descriptionMaxWidth, color: inverted ? 'common.white' : 'text.secondary' }}>
            {description}
          </Typography>
        </Reveal>
      )}
    </Stack>
  );
}
