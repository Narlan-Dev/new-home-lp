import { ReactNode, useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router';

import { Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useIntl } from 'react-intl';

import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';
import { CONTACT } from 'constants/contact';
import { COUPLE } from 'constants/event';
import { HERO_AUTOPLAY_MS, HERO_PANEL_STEP, HERO_PANELS, HERO_SLIDES } from 'constants/hero';
import { SECTION_IDS } from 'constants/routes';
import useSlideshow from 'hooks/useSlideshow';
import { heroBackdrop, heroPlaceholders } from 'themes/theme/default';
import { appear, entrance } from 'utils/animations';
import { onDark, overlay } from 'utils/colorUtils';
import { buildWhatsappUrl } from 'utils/links';
import { scrollToSection } from 'utils/scroll';

import { ArrowLeftIcon, ArrowRightIcon, CalendarIcon, ImageIcon } from 'assets/icons';

const pauseHandlers = (setPaused: (paused: boolean) => void) => ({
  onMouseEnter: () => setPaused(true),
  onMouseLeave: () => setPaused(false),
  onFocus: () => setPaused(true),
  onBlur: () => setPaused(false)
});

function SlideArrow({
  side,
  label,
  onClick,
  setPaused,
  children
}: {
  side: 'left' | 'right';
  label: string;
  onClick: () => void;
  setPaused: (paused: boolean) => void;
  children: ReactNode;
}) {
  return (
    <IconButton
      aria-label={label}
      onClick={onClick}
      {...pauseHandlers(setPaused)}
      sx={(theme: Theme) => ({
        position: 'absolute',
        top: '50%',
        [side]: 56,
        transform: 'translateY(-50%)',
        display: { xs: 'none', md: 'inline-flex' },
        width: 48,
        height: 48,
        border: `1px solid ${onDark(theme, 0.6)}`,
        color: 'common.white',
        '&:hover': { backgroundColor: onDark(theme, 0.12) },
        ...entrance(1200, appear, 800)
      })}
    >
      {children}
    </IconButton>
  );
}

export default function Hero() {
  const intl = useIntl();
  const { index, next, prev, goTo, setPaused } = useSlideshow(HERO_SLIDES.length, HERO_AUTOPLAY_MS);
  const showPlaceholderHint = HERO_SLIDES.some((slide) => !slide.image);
  const currentOf = (panel: number, at = index) => (at + panel * HERO_PANEL_STEP) % HERO_SLIDES.length;
  const keysAt = (at: number) => Array.from({ length: HERO_PANELS }, (_, panel) => `${panel}:${currentOf(panel, at)}`);
  const [mounted, setMounted] = useState(() => new Set(keysAt(index)));
  const [seenIndex, setSeenIndex] = useState(index);

  if (seenIndex !== index) {
    setSeenIndex(index);
    setMounted((previous) => new Set([...previous, ...keysAt(index)]));
  }

  useEffect(() => {
    const [first, ...others] = HERO_SLIDES.flatMap(({ image }) => (image ? [image] : []));
    if (!first) return;

    const preloadOthers = () =>
      others.forEach((src) => {
        new Image().src = src;
      });
    const firstImage = new Image();
    firstImage.onload = preloadOthers;
    firstImage.onerror = preloadOthers;
    firstImage.src = first;
  }, []);

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        '@supports (height: 100svh)': { height: '100svh' },
        minHeight: { xs: 620, md: 660 },
        bgcolor: heroBackdrop,
        color: 'common.white',
        boxShadow: (theme) => `0 20px 40px -10px ${overlay(theme, 0.35)}`
      }}
    >
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, display: 'flex', gap: { xs: 0, md: '6px' } }}>
        {Array.from({ length: HERO_PANELS }, (_, panel) => {
          const current = currentOf(panel);
          return (
            <Box
              key={panel}
              sx={{ position: 'relative', flex: 1, overflow: 'hidden', display: panel === 0 ? 'block' : { xs: 'none', md: 'block' } }}
            >
              {HERO_SLIDES.map((slide, slideIndex) => {
                const active = slideIndex === current;
                if (!active && !mounted.has(`${panel}:${slideIndex}`)) return null;
                return (
                  <Box
                    key={slideIndex}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      opacity: active ? 1 : 0,
                      transform: active ? 'scale(1)' : 'scale(1.06)',
                      transition: `opacity 900ms ease ${panel * 350}ms, transform 6000ms ease-out ${panel * 350}ms`,
                      '@starting-style': { opacity: 0, transform: 'scale(1.06)' },
                      '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'opacity 900ms ease' },
                      backgroundImage: slide.image
                        ? `url("${slide.image}")`
                        : heroPlaceholders[(slideIndex + panel) % heroPlaceholders.length],
                      backgroundSize: 'cover',
                      backgroundPosition: `${slide.focus ?? 50}% 30%`
                    }}
                  />
                );
              })}
            </Box>
          );
        })}
      </Box>
      <Box
        aria-hidden
        sx={(theme) => ({
          position: 'absolute',
          inset: 0,
          background: {
            xs: `linear-gradient(${overlay(theme, 0.55)}, ${overlay(theme, 0.55)})`,
            md: `radial-gradient(ellipse 55% 60% at 50% 50%, ${overlay(theme, 0.72)}, ${overlay(theme, 0.42)})`
          }
        })}
      />

      <Box
        aria-hidden
        sx={(theme) => ({
          position: 'absolute',
          insetInline: 0,
          bottom: 0,
          height: { xs: 140, md: 200 },
          background: `linear-gradient(to bottom, transparent, ${overlay(theme, 0.5)})`
        })}
      />

      <Stack sx={{ position: 'relative', zIndex: 1, alignItems: 'center', textAlign: 'center', px: 3, gap: { xs: '18px', md: '20px' } }}>
        <Typography
          variant="subtitle2"
          component="p"
          sx={(theme) => ({
            color: onDark(theme, 0.9),
            fontSize: { xs: '0.75rem', md: '0.875rem' },
            letterSpacing: { xs: '0.22em', md: '0.24em' },
            ...entrance(200)
          })}
        >
          <SafeFormattedMessage id="landing.hero.eyebrow" />
        </Typography>

        <Typography
          variant="h1"
          component="h1"
          sx={{
            color: 'common.white',
            fontSize: { xs: 'min(4.25rem, calc((100vw - 48px) / 5.03))', md: 'min(8rem, 15svh)' },
            lineHeight: { xs: 0.95, md: 0.92 }
          }}
        >
          <Box component="span" sx={{ display: 'block', ...entrance(350) }}>
            {COUPLE.first}
          </Box>{' '}
          <Box component="span" sx={{ display: 'block', ...entrance(500) }}>
            <Box component="span" sx={{ fontStyle: 'italic', fontWeight: 400 }}>
              &amp;
            </Box>{' '}
            {COUPLE.second}
          </Box>
        </Typography>

        <Typography
          variant="subtitle1"
          sx={(theme) => ({
            maxWidth: { xs: 310, md: 560 },
            color: onDark(theme, 0.92),
            fontSize: { xs: '1rem', md: '1.25rem' },
            lineHeight: 1.5,
            ...entrance(700)
          })}
        >
          <SafeFormattedMessage id="landing.hero.description" />
        </Typography>

        <Stack
          direction="row"
          sx={{ alignItems: 'center', gap: { xs: 1, md: '10px' }, pt: { xs: '4px', md: 1 }, pb: { xs: 0, md: '4px' }, ...entrance(850) }}
        >
          <Box component="span" sx={{ display: 'flex', '& svg': { width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } } }}>
            <CalendarIcon />
          </Box>
          <Typography component="span" sx={{ fontWeight: 500, fontSize: { xs: '0.875rem', md: '1rem' }, lineHeight: 1.302 }}>
            <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
              <SafeFormattedMessage id="landing.hero.date.long" />
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
              <SafeFormattedMessage id="landing.hero.date.short" />
            </Box>
          </Typography>
        </Stack>

        <Stack
          sx={{
            alignItems: 'center',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: '12px', md: 2 },
            pt: { xs: '14px', md: 2 },
            ...entrance(1000)
          }}
        >
          <Button
            variant="contained"
            color="light"
            component={RouterLink}
            to={{ hash: SECTION_IDS.GIFTS }}
            onClick={() => scrollToSection(SECTION_IDS.GIFTS)}
          >
            <SafeFormattedMessage id="landing.hero.cta.gifts" />
          </Button>
          <Button
            variant="outlined"
            color="light"
            href={buildWhatsappUrl(CONTACT.whatsappNumber, intl.formatMessage({ id: 'landing.hero.rsvpMessage' }, { names: COUPLE.names }))}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SafeFormattedMessage id="landing.hero.cta.rsvp" />
          </Button>
        </Stack>
      </Stack>

      <SlideArrow side="left" label={intl.formatMessage({ id: 'landing.hero.slide.previous' })} onClick={prev} setPaused={setPaused}>
        <ArrowLeftIcon />
      </SlideArrow>
      <SlideArrow side="right" label={intl.formatMessage({ id: 'landing.hero.slide.next' })} onClick={next} setPaused={setPaused}>
        <ArrowRightIcon />
      </SlideArrow>

      <Stack
        direction="row"
        {...pauseHandlers(setPaused)}
        sx={{
          position: 'absolute',
          left: '50%',
          bottom: { xs: 44, md: 50 },
          transform: 'translateX(-50%)',
          gap: 1,
          alignItems: 'center',
          ...entrance(1200, appear, 800)
        }}
      >
        {HERO_SLIDES.map((_, slideIndex) => {
          const active = slideIndex === index;
          return (
            <ButtonBase
              key={slideIndex}
              onClick={() => goTo(slideIndex)}
              aria-label={intl.formatMessage({ id: 'landing.hero.slide.goTo' }, { index: slideIndex + 1 })}
              aria-current={active ? 'true' : undefined}
              sx={(theme) => ({
                position: 'relative',
                width: active ? 28 : 6,
                height: 6,
                borderRadius: '3px',
                bgcolor: active ? 'common.white' : onDark(theme, 0.5),
                transition: 'width 300ms ease, background-color 300ms ease',
                '&::after': { content: '""', position: 'absolute', inset: '-10px -4px' }
              })}
            />
          );
        })}
      </Stack>

      {showPlaceholderHint && (
        <Stack
          direction="row"
          sx={(theme) => ({
            position: 'absolute',
            left: 64,
            bottom: 37,
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 1,
            color: onDark(theme, 0.75),
            ...entrance(1300, appear, 800)
          })}
        >
          <Box component="span" sx={{ display: 'flex', opacity: 0.75, '& svg': { width: 16, height: 16 } }}>
            <ImageIcon />
          </Box>
          <Typography variant="caption" sx={{ color: 'inherit' }}>
            <SafeFormattedMessage id="landing.hero.slide.hint" values={{ current: index + 1, total: HERO_SLIDES.length }} />
          </Typography>
        </Stack>
      )}
    </Box>
  );
}
