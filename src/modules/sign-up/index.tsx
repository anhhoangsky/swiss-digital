import React from 'react';

import { useKYCVerify } from '@/stores/KYCVerifyStore';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

import ActionStepKyc from './components/ActionStepKyc';
import ChoseInvestorsTypeStep from './components/ChoseInvestorsTypeStep';
import AddressStep from './components/Individual/Address';
import IdentityDetail from './components/Individual/IdentityDetail';
import KYCStep from './components/Individual/KYCStep';
import PersonalInformation from './components/Individual/PersonalInformation';
import TokenWallet from './components/Individual/TokenWallet';
import KYCVerification from './components/KYC/KYCVerification';
import MultiStepProgressBar from './components/StepProgressBar';

interface Props {}

const SignUpPage: FCC<Props> = () => {
  const { current } = useSignUpStore();
  const { stepKyc } = useKYCVerify();
  return (
    <>
      <div className="flex h-full min-h-[calc(100vh-var(--footer-h)-var(--header-h))] flex-col justify-between pb-8">
        {current === 'KYC_VERIFICATION' && (
          <>
            <KYCVerification />
            <ActionStepKyc />
          </>
        )}
        {current === 'CHOOSE_TYPE' && <ChoseInvestorsTypeStep />}
        {current !== 'KYC_VERIFICATION' && current !== 'CHOOSE_TYPE' && <MultiStepProgressBar />}
        {current === 'PERSONAL_INFO' && <PersonalInformation />}
        {current === 'ADDRESS' && <AddressStep />}
        {current === 'ID_DETAIL' && <IdentityDetail />}
        {current === 'KYC' && <KYCStep />}
        {current === 'TOKEN_WALLET' && <TokenWallet />}
      </div>
    </>
  );
};

export default SignUpPage;
