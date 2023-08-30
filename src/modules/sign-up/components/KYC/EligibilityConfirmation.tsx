import React from 'react';

import { useKYCVerify } from '@/stores/KYCVerifyStore';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

import ActionStepKyc from '../ActionStepKyc';
import CardVerifyEligibility from './components/CardVerifyEligibility';
import { listCardEligibility } from './utils/constant';

const EligibilityConfirmation: FCC = () => {
  const { cardEligibility, setCardEligibility } = useKYCVerify();
  const { setStepKyc } = useKYCVerify();
  const { prevStep } = useSignUpStore();
  const handleContinue = () => {
    setStepKyc('ComplianceAcceptance');
  };

  const handleBack = () => {
    prevStep();
  };

  return (
    <>
      <div className="flex h-full flex-col items-center  pl-[15%] pr-[15%] pt-[5%]">
        <p className="text-xl">Eligibility Confirmation</p>
        <div className="mt-5 flex w-full flex-col justify-between gap-4 sm:flex-row">
          {listCardEligibility.map((item) => {
            const { title = '', content = '' } = item;
            return (
              <CardVerifyEligibility
                onClick={() => setCardEligibility(title)}
                title={title}
                content={content}
                isChoose={cardEligibility === title}
              />
            );
          })}
        </div>
        <p className="my-4 text-sm sm:mt-[80px]">
          *Persons or legal entities registered in jurisdictions blacklisted by the Organization for Economic
          Cooperation & Development (OECD) are not permitted to invest in the The Hashgraph Association. The following
          blacklisted jurisdictions are American Samoa, Fiji, Guam, Palau, Panama, Samoa, Trinidad & Tobago, and US
          Virgin Islands.
        </p>
      </div>
      <ActionStepKyc functionContinue={handleContinue} functionBack={handleBack} disabledContinue={!cardEligibility} />
    </>
  );
};

export default EligibilityConfirmation;
