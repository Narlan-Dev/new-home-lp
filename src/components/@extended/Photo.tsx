import { ReactNode, useState } from 'react';

import { SxProps, Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';

import { ImageIcon } from 'assets/icons';

interface PhotoProps {
  src?: string;
  alt: string;
  iconSize?: number | { xs: number; md: number };
  caption?: ReactNode;
  eager?: boolean;
  onLoadError?: () => void;
  sx?: SxProps<Theme>;
}

export default function Photo({ src, alt, iconSize = 40, caption, eager = false, onLoadError, sx }: PhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = Boolean(src) && src !== failedSrc;

  return (
    <Box
      sx={[
        {
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1.5,
          overflow: 'hidden',
          bgcolor: 'background.media',
          color: 'secondary.main'
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {showImage ? (
        <Box
          component="img"
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'low' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            setFailedSrc(src);
            onLoadError?.();
          }}
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <>
          <Box component="span" sx={{ display: 'flex', '& svg': { width: iconSize, height: iconSize } }}>
            <ImageIcon />
          </Box>
          {caption}
        </>
      )}
    </Box>
  );
}
