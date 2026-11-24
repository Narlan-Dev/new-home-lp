import { keyframes } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.07); opacity: 1; }
`;

const slide = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(250%); }
`;

interface LoaderProps {
  visible?: boolean;
}

export default function Loader({ visible = true }: LoaderProps) {
  return (
    <Fade in={visible} appear={false} timeout={{ exit: 600 }} unmountOnExit>
      <Box
        role="status"
        aria-label="Carregando"
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 2001,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          bgcolor: 'background.soft'
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 512 512"
          width={72}
          height={72}
          aria-hidden="true"
          sx={{
            color: 'primary.main',
            animation: `${pulse} 1.8s ease-in-out infinite`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' }
          }}
        >
          <rect width="512" height="512" rx="112" fill="currentColor" />
          <polygon points="256,80 448,244 448,436 64,436 64,244" fill="#fff" />
          <polygon
            points="256.0,251.0 256.0,250.5 256.1,249.2 256.5,247.0 257.2,243.9 258.3,240.2 259.9,236.0 262.0,231.3 264.8,226.3 268.3,221.1 272.4,216.1 277.2,211.2 282.6,206.7 288.7,202.7 295.3,199.4 302.4,196.8 309.8,195.1 317.6,194.3 325.5,194.4 333.4,195.6 341.2,197.7 348.8,200.8 356.0,204.8 362.8,209.6 368.9,215.2 374.2,221.4 378.8,228.2 382.4,235.5 385.1,243.2 386.7,251.1 387.2,259.2 386.7,267.4 385.1,275.6 382.4,283.8 378.8,291.8 374.2,299.8 368.9,307.6 362.8,315.2 356.0,322.7 348.8,330.0 341.2,337.1 333.4,344.1 325.5,351.0 317.6,357.7 309.8,364.3 302.4,370.8 295.3,377.1 288.7,383.3 282.6,389.3 277.2,395.2 272.4,400.7 268.3,406.0 264.8,410.9 262.0,415.4 259.9,419.4 258.3,423.0 257.2,425.9 256.5,428.3 256.1,430.0 256.0,431.1 256.0,431.4 256.0,431.1 255.9,430.0 255.5,428.3 254.8,425.9 253.7,423.0 252.1,419.4 250.0,415.4 247.2,410.9 243.7,406.0 239.6,400.7 234.8,395.2 229.4,389.3 223.3,383.3 216.7,377.1 209.6,370.8 202.2,364.3 194.4,357.7 186.5,351.0 178.6,344.1 170.8,337.1 163.2,330.0 156.0,322.7 149.2,315.2 143.1,307.6 137.8,299.8 133.2,291.8 129.6,283.8 126.9,275.6 125.3,267.4 124.8,259.2 125.3,251.1 126.9,243.2 129.6,235.5 133.2,228.2 137.8,221.4 143.1,215.2 149.2,209.6 156.0,204.8 163.2,200.8 170.8,197.7 178.6,195.6 186.5,194.4 194.4,194.3 202.2,195.1 209.6,196.8 216.7,199.4 223.3,202.7 229.4,206.7 234.8,211.2 239.6,216.1 243.7,221.1 247.2,226.3 250.0,231.3 252.1,236.0 253.7,240.2 254.8,243.9 255.5,247.0 255.9,249.2 256.0,250.5"
            fill="currentColor"
          />
        </Box>
        <Box sx={{ position: 'relative', width: 120, height: 3, overflow: 'hidden', borderRadius: '2px', bgcolor: 'divider' }}>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              width: '40%',
              borderRadius: '2px',
              bgcolor: 'primary.main',
              animation: `${slide} 1.2s ease-in-out infinite`,
              '@media (prefers-reduced-motion: reduce)': { animation: 'none', width: '100%', opacity: 0.4 }
            }}
          />
        </Box>
      </Box>
    </Fade>
  );
}
