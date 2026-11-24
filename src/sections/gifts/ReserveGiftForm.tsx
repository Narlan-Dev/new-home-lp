import { ChangeEvent, FormEvent, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useIntl } from 'react-intl';

import FormField from 'components/@extended/FormField';
import SafeFormattedMessage from 'components/@extended/SafeFormattedMessage';
import { isGiftUnavailable, useReserveGiftMutation } from 'framework/rest/reservations';
import {
  emptyReserveGiftValues,
  firstName,
  formatWhatsapp,
  RESERVE_LIMITS,
  ReserveGiftField,
  validateReserveGift
} from './ReserveGiftForm.schema';
import colors from 'themes/theme/default';
import { clearGuestProfile, loadGuestProfile, saveGuestProfile } from 'utils/guestProfile';

import { Gift, ReserveGiftValues } from 'types/gifts';

import { CheckIcon } from 'assets/icons';

interface ReserveGiftFormProps {
  gift: Gift;
  onCancel: () => void;
  onReserved: (guestName: string) => void;
}

const fieldId = (field: ReserveGiftField) => `reserve-${field}`;

const checkboxSx = {
  width: 20,
  height: 20,
  borderRadius: '6px',
  border: `1px solid ${colors.inputBorder}`,
  bgcolor: 'common.white',
  flexShrink: 0
};

export default function ReserveGiftForm({ gift, onCancel, onReserved }: ReserveGiftFormProps) {
  const intl = useIntl();
  const [savedProfile, setSavedProfile] = useState(loadGuestProfile);
  const [values, setValues] = useState<ReserveGiftValues>(() => ({ ...emptyReserveGiftValues, ...savedProfile }));
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<Partial<Record<ReserveGiftField, string>>>({});
  const [failure, setFailure] = useState<'unavailable' | 'generic' | null>(null);
  const { mutateAsync: reserve, isPending: pending, isSuccess } = useReserveGiftMutation();
  const takenByOther = gift.reserved === true && !pending && !isSuccess;

  const handleClearProfile = () => {
    clearGuestProfile();
    setSavedProfile(null);
    setValues(emptyReserveGiftValues);
    setErrors({});
  };

  const handleChange =
    (field: 'name' | 'email' | 'message' | 'whatsapp') => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = field === 'whatsapp' ? formatWhatsapp(event.target.value) : event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  const errorText = (field: ReserveGiftField) => (errors[field] ? intl.formatMessage({ id: errors[field] }) : undefined);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validateReserveGift(values);
    setErrors(found);
    const firstInvalid = (['name', 'whatsapp', 'email', 'message'] as const).find((field) => found[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid === 'message' ? 'reserve-message' : fieldId(firstInvalid))?.focus();
      return;
    }

    setFailure(null);
    try {
      await reserve({ gift, values });
    } catch (error) {
      setFailure(isGiftUnavailable(error) ? 'unavailable' : 'generic');
      return;
    }

    if (remember)
      saveGuestProfile({ name: values.name.trim(), whatsapp: values.whatsapp, email: values.email.trim(), anonymous: values.anonymous });
    else clearGuestProfile();
    onReserved(firstName(values.name));
  };

  return (
    <Stack component="form" noValidate onSubmit={handleSubmit} sx={{ gap: { xs: '20px', md: 3 } }}>
      {savedProfile && (
        <Typography variant="body2" role="status" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
          <SafeFormattedMessage id="reserve.remembered" values={{ name: firstName(savedProfile.name) }} />{' '}
          <Link
            component="button"
            type="button"
            onClick={handleClearProfile}
            underline="always"
            sx={{ color: 'primary.main', verticalAlign: 'baseline' }}
          >
            <SafeFormattedMessage id="reserve.remembered.clear" />
          </Link>
        </Typography>
      )}

      <FormField
        id={fieldId('name')}
        label={<SafeFormattedMessage id="reserve.field.name.label" />}
        placeholder={intl.formatMessage({ id: 'reserve.field.name.placeholder' })}
        helperText={<SafeFormattedMessage id="reserve.field.name.help" />}
        errorText={errorText('name')}
        value={values.name}
        onChange={handleChange('name')}
        slotProps={{ input: { autoComplete: 'name', 'aria-required': true, maxLength: RESERVE_LIMITS.nameMax } }}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: '20px', md: 2 } }}>
        <FormField
          id={fieldId('whatsapp')}
          label={<SafeFormattedMessage id="reserve.field.whatsapp.label" />}
          placeholder={intl.formatMessage({ id: 'reserve.field.whatsapp.placeholder' })}
          helperText={<SafeFormattedMessage id="reserve.field.whatsapp.help" />}
          errorText={errorText('whatsapp')}
          value={values.whatsapp}
          onChange={handleChange('whatsapp')}
          slotProps={{ input: { type: 'tel', inputMode: 'tel', autoComplete: 'tel-national', 'aria-required': true } }}
        />
        <FormField
          id={fieldId('email')}
          label={<SafeFormattedMessage id="reserve.field.email.label" />}
          placeholder={intl.formatMessage({ id: 'reserve.field.email.placeholder' })}
          helperText={<SafeFormattedMessage id="reserve.field.email.help" />}
          helperTextSx={{ display: { xs: 'none', md: 'block' } }}
          errorText={errorText('email')}
          value={values.email}
          onChange={handleChange('email')}
          slotProps={{ input: { type: 'email', inputMode: 'email', autoComplete: 'email' } }}
        />
      </Box>

      <FormField
        id="reserve-message"
        multiline
        minRows={3}
        label={<SafeFormattedMessage id="reserve.field.message.label" />}
        placeholder={intl.formatMessage({ id: 'reserve.field.message.placeholder' })}
        errorText={errorText('message')}
        value={values.message}
        onChange={handleChange('message')}
        slotProps={{ input: { maxLength: RESERVE_LIMITS.messageMax } }}
      />

      <FormControlLabel
        sx={{ alignItems: 'flex-start', m: 0, gap: 1.5 }}
        control={
          <Checkbox
            checked={values.anonymous}
            onChange={(event) => setValues((current) => ({ ...current, anonymous: event.target.checked }))}
            disableRipple
            icon={<Box sx={checkboxSx} />}
            checkedIcon={
              <Box
                sx={{
                  ...checkboxSx,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'primary.main',
                  borderColor: 'primary.main',
                  color: 'common.white'
                }}
              >
                <CheckIcon size={14} />
              </Box>
            }
            sx={{ p: 0 }}
          />
        }
        label={
          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '0.875rem' }}>
            <SafeFormattedMessage id="reserve.field.anonymous" />
          </Typography>
        }
        slotProps={{ typography: { component: 'div' } }}
      />

      <FormControlLabel
        sx={{ alignItems: 'flex-start', m: 0, gap: 1.5 }}
        control={
          <Checkbox
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            disableRipple
            icon={<Box sx={checkboxSx} />}
            checkedIcon={
              <Box
                sx={{
                  ...checkboxSx,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'primary.main',
                  borderColor: 'primary.main',
                  color: 'common.white'
                }}
              >
                <CheckIcon size={14} />
              </Box>
            }
            sx={{ p: 0 }}
          />
        }
        label={
          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '0.875rem' }}>
            <SafeFormattedMessage id="reserve.field.remember" />
          </Typography>
        }
        slotProps={{ typography: { component: 'div' } }}
      />

      <Stack
        sx={{
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'stretch', md: 'flex-start' },
          gap: { xs: '12px', md: '12px' },
          pt: { xs: 1, md: 0 }
        }}
      >
        <Button type="submit" variant="contained" loading={pending} disabled={takenByOther || failure === 'unavailable'}>
          <SafeFormattedMessage id="reserve.submit" />
        </Button>
        <Button variant="outlined" onClick={onCancel} disabled={pending}>
          <SafeFormattedMessage id="reserve.cancel" />
        </Button>
      </Stack>

      <Typography variant="caption" sx={{ color: 'text.secondary', textAlign: { xs: 'center', md: 'left' } }}>
        <SafeFormattedMessage id="reserve.note" />
      </Typography>

      {(takenByOther || failure) && (
        <Typography variant="caption" role="alert" sx={{ color: 'error.main', textAlign: { xs: 'center', md: 'left' } }}>
          <SafeFormattedMessage id={takenByOther || failure === 'unavailable' ? 'reserve.error.unavailable' : 'reserve.error.generic'} />
        </Typography>
      )}
    </Stack>
  );
}
