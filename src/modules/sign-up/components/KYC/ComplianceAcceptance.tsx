import React from 'react';

import { useKYCVerify } from '@/stores/KYCVerifyStore';

import ActionStepKyc from '../ActionStepKyc';
import CardCompliance from './components/CardCompliance';
import { listCardCompliance } from './utils/constant';

interface Props {}

function ComplianceAcceptance(props: Props) {
  const { cardCompliance, setCardCompliance } = useKYCVerify();
  const { setStepKyc } = useKYCVerify();

  const handleContinue = () => {
    setStepKyc('VerificationSuccessful');
  };

  const handleBack = () => {
    setStepKyc('Eligibility');
  };

  return (
    <>
      <div className="flex h-full flex-col items-center pl-[15%] pr-[15%] pt-[5%]">
        <p className="text-xl">Compliance Acceptance </p>
        <div className="mt-5 flex w-full flex-col justify-between gap-5 sm:flex-row">
          {listCardCompliance.map((item) => {
            const { title = '', content = '' } = item;
            return (
              <CardCompliance
                onClick={() => setCardCompliance(title)}
                title={title}
                content={content}
                isChoose={cardCompliance === title}
              />
            );
          })}
        </div>
        <p className="my-4 text-sm sm:mt-[80px]">
          For regulatory and compliancy purposes, The Hashgraph Association is required to perform a KYC (Know- Your-
          Customer) and AML (Anti- Money Laundering) verification on all Purchasers of residences. Please register below
          to begin the digital onboarding process and access the investment fund for the purchase of your home at sea.
        </p>
      </div>
      <ActionStepKyc functionContinue={handleContinue} functionBack={handleBack} disabledContinue={!cardCompliance} />
    </>
  );
}

export default ComplianceAcceptance;
