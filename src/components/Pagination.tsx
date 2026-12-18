import { SxProps, Theme } from '@mui/material/styles';
import MuiPagination from '@mui/material/Pagination';

import { useIntl } from 'react-intl';

interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  sx?: SxProps<Theme>;
}

export default function Pagination({ page, pageCount, onChange, sx }: PaginationProps) {
  const intl = useIntl();
  if (pageCount <= 1) return null;

  return (
    <MuiPagination
      page={page}
      count={pageCount}
      onChange={(_event, value) => onChange(value)}
      color="primary"
      shape="rounded"
      siblingCount={1}
      aria-label={intl.formatMessage({ id: 'pagination.label' })}
      getItemAriaLabel={(type, itemPage, selected) => {
        if (type === 'previous') return intl.formatMessage({ id: 'pagination.previous' });
        if (type === 'next') return intl.formatMessage({ id: 'pagination.next' });
        return intl.formatMessage({ id: selected ? 'pagination.current' : 'pagination.page' }, { page: itemPage });
      }}
      sx={[
        {
          '& .MuiPagination-ul': { flexWrap: 'nowrap', justifyContent: 'center' },
          '& .MuiPaginationItem-root': { minWidth: { xs: 30, sm: 32 }, height: { xs: 30, sm: 32 }, mx: { xs: '1px', sm: '3px' }, px: 0 }
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    />
  );
}
