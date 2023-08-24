import React from 'react';

import { useKYCVerify } from '@/stores/KYCVerifyStore';
import type { FCC } from '@/types';

import ComplianceAcceptance from './ComplianceAcceptance';
import EligibilityConfirmation from './EligibilityConfirmation';
import { KYCStep } from './utils/constanst';
import VerifySuccessful from './VerifySuccessful';

interface Props {}

const KYCVerification: FCC<Props> = () => {
  const { stepKyc } = useKYCVerify();

  if (stepKyc === KYCStep.Eligibility) {
    return <EligibilityConfirmation />;
  }

  if (stepKyc === 'ComplianceAcceptance') {
    return <ComplianceAcceptance />;
  }

  return <VerifySuccessful />;
};

export default KYCVerification;
