import { ComponentProps } from 'react';

import { FormattedMessage } from 'react-intl';

type Props = ComponentProps<typeof FormattedMessage>;

export default function SafeFormattedMessage({ id, defaultMessage, ...rest }: Props) {
  return <FormattedMessage id={id} defaultMessage={defaultMessage ?? id} {...rest} />;
}
