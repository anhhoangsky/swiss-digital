import React from 'react';

import { usePasswordTabStore } from '@/stores/PasswordTabStore';
import type { FCC } from '@/types';

import OTPForm from './OTPForm';
import PasswordForm from './PasswordForm';

interface Props {}

const PasswordTab: FCC<Props> = () => {
  const { current } = usePasswordTabStore();
  return (
    <>
      {current === 'PASSWORD_FORM' && <PasswordForm />}
      {current === 'OTP' && <OTPForm />}
    </>
  );
};

export default PasswordTab;
