import { useState } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Reveal from 'components/Reveal';
import Section from 'components/Section';
import SectionHeader from 'components/SectionHeader';
import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';
import ErrorState from 'components/ErrorState';
import Pagination from 'components/Pagination';
import { GIFTS_PAGE_SIZE } from 'constants/gifts';
import { SECTION_IDS } from 'constants/routes';
import { useGifts } from 'framework/rest/gifts';
import { useRealtimeGifts } from 'framework/rest/realtime';
import { pageCountOf, paginate } from 'utils/gifts';
import { scrollToSection } from 'utils/scroll';
import GiftCard from 'sections/gifts/GiftCard';
import GiftCardSkeleton from 'sections/gifts/GiftCardSkeleton';
import ReserveGiftDialog from 'sections/gifts/ReserveGiftDialog';

import { Gift } from 'types/gifts';

const SKELETON_COUNT = 4;

const gridSx = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(4, minmax(0, 1fr))' },
  gap: { xs: '12px', md: 3 },
  pt: { xs: '44px', md: 8 }
};

export default function Gifts() {
  const [page, setPage] = useState(1);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { gifts, isLoading, error, isFetching, refetch } = useGifts();
  useRealtimeGifts();

  const { page: currentPage, items: visibleGifts } = paginate(gifts, page, GIFTS_PAGE_SIZE);
  const pageCount = pageCountOf(gifts.length, GIFTS_PAGE_SIZE);

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    scrollToSection(SECTION_IDS.GIFTS);
  };

  const handleReserve = (gift: Gift) => {
    setSelectedGift(gift);
    setDialogOpen(true);
  };

  let content;
  if (isLoading) {
    content = (
      <Box aria-busy="true" sx={gridSx}>
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <GiftCardSkeleton key={index} />
        ))}
      </Box>
    );
  } else if (error) {
    content = (
      <ErrorState
        message={<SafeFormattedMessage id="landing.gifts.loadError" />}
        retrying={isFetching}
        onRetry={() => void refetch()}
        sx={{ pt: { xs: '44px', md: 8 } }}
      />
    );
  } else if (gifts.length === 0) {
    content = (
      <Typography sx={{ pt: { xs: '44px', md: 8 }, textAlign: 'center', color: 'text.secondary' }}>
        <SafeFormattedMessage id="landing.gifts.empty" />
      </Typography>
    );
  } else {
    content = (
      <Box sx={gridSx}>
        {visibleGifts.map((gift) => (
          <Reveal key={gift.id} group="gifts" stagger={90} distance={32} sx={{ display: 'flex' }}>
            <GiftCard gift={gift} onReserve={handleReserve} />
          </Reveal>
        ))}
      </Box>
    );
  }

  return (
    <Section id={SECTION_IDS.GIFTS} tone="soft">
      <SectionHeader
        eyebrow={<SafeFormattedMessage id="landing.gifts.eyebrow" />}
        title={<SafeFormattedMessage id="landing.gifts.title" />}
        description={<SafeFormattedMessage id="landing.gifts.description" />}
      />

      {content}

      {!isLoading && !error && pageCount > 1 && (
        <Reveal variant="fade" sx={{ display: 'flex', justifyContent: 'center', pt: { xs: '36px', md: 7 } }}>
          <Pagination page={currentPage} pageCount={pageCount} onChange={handlePageChange} />
        </Reveal>
      )}

      <ReserveGiftDialog
        key={selectedGift?.id ?? 'none'}
        gift={selectedGift ? (gifts.find((gift) => gift.id === selectedGift.id) ?? selectedGift) : null}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onExited={() => setSelectedGift(null)}
      />
    </Section>
  );
}
