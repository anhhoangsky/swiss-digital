import React from 'react';

import { Successful } from '@/icons';
import { useKYCVerify } from '@/stores/KYCVerifyStore';
import { useSignUpStore } from '@/stores/SignUpStore';

import ActionStepKyc from '../ActionStepKyc';

const VerifySuccessful = () => {
  const { setStepKyc } = useKYCVerify();
  const { nextStep } = useSignUpStore();

  const handleContinue = () => {
    nextStep();
  };

  const handleBack = () => {
    setStepKyc('ComplianceAcceptance');
  };

  return (
    <>
      <div className="flex h-full flex-col items-center  pl-[15%] pr-[15%] pt-[5%]">
        <p className="text-xl">Verification Completed</p>
        <Successful className="mt-5" />
        <p className="mt-5 text-center text-4xl font-medium sm:text-left">Verification Successful</p>
        <p className="mt-5 text-center text-base sm:text-left">You’ve completed the KYC Verification process!</p>
      </div>
      <ActionStepKyc functionContinue={handleContinue} functionBack={handleBack} disabledContinue={false} />
    </>
  );
};

export default VerifySuccessful;
