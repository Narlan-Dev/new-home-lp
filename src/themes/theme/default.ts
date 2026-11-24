export const colors = {
  white: '#ffffff',
  espresso: '#946a63',
  ink: '#2f2827',
  slate: '#6b605e',
  accent: '#8f5f58',
  placeholder: '#a09390',
  divider: '#eddcd5',
  inputBorder: '#dcc8c0',
  media: '#f4e5df',
  soft: '#fbf3f0',
  overlay: '#1f1918'
} as const;

const gradient = (direction: string, from: string, to: string) => `linear-gradient(${direction}, ${from}, ${to})`;

export const heroPlaceholders = [
  { xs: gradient('to bottom', '#e3cbc4', '#8a6a64'), md: gradient('to right', '#e3cbc4', '#8a6a64') },
  { xs: gradient('to top', '#dcbfb7', '#7f625c'), md: gradient('to left', '#dcbfb7', '#7f625c') },
  { xs: gradient('to bottom right', '#e8d3cc', '#906f68'), md: gradient('to bottom right', '#e8d3cc', '#906f68') }
] as const;

export const heroBackdrop = '#8a6a64';

export default colors;
