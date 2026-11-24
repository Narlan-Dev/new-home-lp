import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';

import Loader from 'components/Loader';
import Header from 'components/pages/Header';
import { HERO_PANEL_STEP, HERO_PANELS, HERO_SLIDES } from 'constants/hero';
import useImagesReady from 'hooks/useImagesReady';
import About from 'sections/landing/About';
import Contact from 'sections/landing/Contact';
import EventInfo from 'sections/landing/EventInfo';
import Faq from 'sections/landing/Faq';
import Gifts from 'sections/landing/Gifts';
import Hero from 'sections/landing/Hero';
import Schedule from 'sections/landing/Schedule';
import { scrollToSection } from 'utils/scroll';

const firstHeroImages = (panels: number) =>
  Array.from({ length: panels }, (_, panel) => HERO_SLIDES[(panel * HERO_PANEL_STEP) % HERO_SLIDES.length]?.image).filter(
    (image): image is string => Boolean(image)
  );

const pausedAnimations = { '& *, & *::before, & *::after': { animationPlayState: 'paused !important' } };

export default function Landing() {
  const { hash } = useLocation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });
  const ready = useImagesReady(firstHeroImages(isDesktop ? HERO_PANELS : 1));

  useEffect(() => {
    if (!hash) return;
    const timeout = setTimeout(() => scrollToSection(hash.replace('#', '')), 100);
    return () => clearTimeout(timeout);
  }, [hash]);

  return (
    <Box sx={[{ position: 'relative' }, !ready && pausedAnimations]}>
      <Loader visible={!ready} />
      <Header />
      <Box component="main">
        <Hero />
        <EventInfo />
        <About />
        <Schedule />
        <Gifts />
        <Faq />
        <Contact />
      </Box>
    </Box>
  );
}
