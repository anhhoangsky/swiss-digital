import React from 'react';

import { useKYCVerify } from '@/stores/KYCVerifyStore';

import CardCompliance from './components/CardCompliance';
import { listCardCompliance } from './utils/constanst';

interface Props {}

function ComplianceAcceptance(props: Props) {
  const { cardCompliance, setCardCompliance } = useKYCVerify();
  return (
    <div className="flex h-full flex-col items-center pl-[15%] pr-[15%] pt-[5%]">
      <p className="text-xl">Compliance Acceptance </p>
      <div className="mt-[20px] flex w-full flex-col justify-between gap-5 sm:flex-row">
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
  );
}

export default ComplianceAcceptance;
