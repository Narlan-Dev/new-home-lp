import { ReactNode } from 'react';

import { SxProps, Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useIntl } from 'react-intl';

import Reveal from 'components/Reveal';
import Section from 'components/Section';
import SectionHeader from 'components/SectionHeader';
import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';
import { AUTHOR, CONTACT, PIX } from 'constants/contact';
import { COUPLE, EVENT } from 'constants/event';
import { SECTION_IDS } from 'constants/routes';
import useCopyToClipboard from 'hooks/useCopyToClipboard';
import { buildInstagramUrl, buildWhatsappUrl } from 'utils/links';

import { InstagramIcon, MailIcon, PhoneIcon } from 'assets/icons';

const cardSx = {
  flex: 1,
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: { xs: '20px', md: '24px' },
  p: { xs: '28px', md: 5 }
} satisfies SxProps<Theme>;

function BreakableKey({ value }: { value: string }) {
  const [user, ...domain] = value.split('@');
  if (!domain.length) return value;

  return (
    <>
      {user}@<wbr />
      {domain.join('@')}
    </>
  );
}

function ContactLine({ href, icon, children, external }: { href: string; icon: ReactNode; children: ReactNode; external?: boolean }) {
  return (
    <Reveal variant="right" distance={24} group="contact-lines" stagger={100} delay={250} sx={{ width: 'fit-content' }}>
      <Link
        href={href}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        sx={{ display: 'flex', alignItems: 'center', gap: '14px', color: 'text.primary', width: 'fit-content' }}
      >
        <Box component="span" sx={{ display: 'flex', flexShrink: 0, color: 'secondary.main' }}>
          {icon}
        </Box>
        <Typography component="span" sx={{ color: 'inherit', fontSize: { xs: '1rem', md: '1.0625rem' }, lineHeight: 1.302 }}>
          {children}
        </Typography>
      </Link>
    </Reveal>
  );
}

export default function Contact() {
  const intl = useIntl();
  const { copied, copy } = useCopyToClipboard();

  return (
    <Section id={SECTION_IDS.CONTACT} tone="soft" sx={{ pt: { xs: 9, md: 14 }, pb: { xs: '28px', md: 5 } }}>
      <SectionHeader
        titleSx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, lineHeight: { xs: 1.02, md: 1 } }}
        descriptionMaxWidth={{ xs: 350, md: 560 }}
        eyebrow={<SafeFormattedMessage id="landing.contact.eyebrow" />}
        title={<SafeFormattedMessage id="landing.contact.title" />}
        description={<SafeFormattedMessage id="landing.contact.description" />}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 3 }, pt: { xs: 5, md: 8 } }}>
        <Reveal group="contact-cards" stagger={160} delay={100} distance={36} sx={{ display: 'flex' }}>
          <Stack sx={[cardSx, { flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: { xs: '22px', md: 4 } }]}>
            <Reveal variant="pop" duration={800} delay={450} sx={{ flexShrink: 0 }}>
              <Box
                component="img"
                src={PIX.qrImage}
                alt={intl.formatMessage({ id: 'landing.contact.pix.qr' })}
                sx={{
                  display: 'block',
                  width: { xs: 176, md: 192 },
                  height: { xs: 176, md: 192 },
                  objectFit: 'contain',
                  bgcolor: 'common.white',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: '16px'
                }}
              />
            </Reveal>

            <Stack
              sx={{ flex: 1, minWidth: 0, gap: 1, alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}
            >
              <Typography variant="subtitle2" component="p" sx={{ color: 'text.secondary' }}>
                <SafeFormattedMessage id="landing.contact.pix.label" />
              </Typography>
              <Typography variant="h4" component="p" sx={{ color: 'text.primary', overflowWrap: 'anywhere' }}>
                <BreakableKey value={PIX.key} />
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: { xs: '0.875rem', md: '0.875rem' }, lineHeight: 1.302 }}>
                {PIX.holder}
              </Typography>
              <Box sx={{ pt: { xs: '10px', md: '12px' } }}>
                <Button variant="contained" onClick={() => copy(PIX.payload)} sx={{ minWidth: 186 }}>
                  <SafeFormattedMessage id={copied ? 'landing.contact.pix.copied' : 'landing.contact.pix.copy'} />
                </Button>
                <Box
                  component="span"
                  role="status"
                  sx={{
                    position: 'absolute',
                    width: '1px',
                    height: '1px',
                    overflow: 'hidden',
                    clipPath: 'inset(50%)',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {copied ? intl.formatMessage({ id: 'landing.contact.pix.copied' }) : ''}
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Reveal>

        <Reveal group="contact-cards" stagger={160} delay={100} distance={36} sx={{ display: 'flex' }}>
          <Stack sx={[cardSx, { gap: { xs: '20px', md: '22px' } }]}>
            <Typography variant="h4" component="h3" sx={{ color: 'text.primary', lineHeight: 1.211 }}>
              <SafeFormattedMessage id="landing.contact.card.title" />
            </Typography>
            <ContactLine external href={buildWhatsappUrl(CONTACT.whatsappNumber)} icon={<PhoneIcon />}>
              <SafeFormattedMessage id="landing.contact.whatsapp" values={{ phone: CONTACT.phoneDisplay }} />
            </ContactLine>
            <ContactLine href={`mailto:${CONTACT.email}`} icon={<MailIcon />}>
              {CONTACT.email}
            </ContactLine>
            {CONTACT.instagram && (
              <ContactLine external href={buildInstagramUrl(CONTACT.instagram)} icon={<InstagramIcon />}>
                @{CONTACT.instagram}
              </ContactLine>
            )}
          </Stack>
        </Reveal>
      </Box>

      <Reveal variant="fade" duration={1000}>
        <Stack
          sx={{
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: { xs: 1, md: 2 },
            mt: { xs: '44px', md: 7 },
            pt: { xs: '20px', md: 3 },
            borderTop: '1px solid',
            borderColor: 'divider',
            color: 'text.secondary'
          }}
        >
          <Typography variant="body2" sx={{ color: 'inherit' }}>
            <SafeFormattedMessage
              id="landing.contact.credits.copyright"
              values={{ year: new Date(EVENT.startsAt).getFullYear(), names: COUPLE.names }}
            />
          </Typography>
          <Typography variant="body2" sx={{ color: 'inherit' }}>
            <SafeFormattedMessage
              id="landing.contact.credits.madeWith"
              values={{
                author: (
                  <Link
                    href={AUTHOR.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: 'inherit', textDecoration: 'underline', whiteSpace: 'nowrap' }}
                  >
                    {AUTHOR.name}
                  </Link>
                )
              }}
            />
          </Typography>
        </Stack>
      </Reveal>
    </Section>
  );
}
