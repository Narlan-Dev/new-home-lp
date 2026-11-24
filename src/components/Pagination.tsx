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
      siblingCount={0}
      aria-label={intl.formatMessage({ id: 'pagination.label' })}
      getItemAriaLabel={(type, itemPage, selected) => {
        if (type === 'previous') return intl.formatMessage({ id: 'pagination.previous' });
        if (type === 'next') return intl.formatMessage({ id: 'pagination.next' });
        return intl.formatMessage({ id: selected ? 'pagination.current' : 'pagination.page' }, { page: itemPage });
      }}
      sx={sx}
    />
  );
}
