import { useRouter } from 'next/router';
import React from 'react';

import type { FCC } from '@/types';

import StepWrapper from '../StepWrapper';
import CreditCard from './CreditCard';
import MenuTabs from './MenuTabs';
import OnlineBankingTab from './OnlineBanking/OnlineBankingTab';
import WalletTab from './Wallet/WalletTab';

interface Props {}

const PaymentCheckoutStep: FCC<Props> = () => {
  const router = useRouter();
  const tab = router.query.tab as string;

  return (
    <>
      <StepWrapper>
        <div className="mt-4 flex flex-col items-center sm:mt-12">
          <h1 className="my-5 text-2xl">Choose Payment Mode</h1>
        </div>
        <div className="mb-8 flex flex-col gap-5 sm:mx-44">
          <MenuTabs />
        </div>
        {(!tab || tab === 'credit-card') && <CreditCard />}
        {tab === 'wallet' && <WalletTab />}
        {tab === 'online-banking' && <OnlineBankingTab />}
      </StepWrapper>
    </>
  );
};

export default PaymentCheckoutStep;
