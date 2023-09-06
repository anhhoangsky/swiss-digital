import React from 'react';

import { Separator } from '@/components/ui/separator';
import type { FCC } from '@/types';

import ActionCreditCard from './ActionCreditCard';
import CreditCardTab from './CreditCardTab';
import ItemDetail from './ItemDetail';
import StepWrapper from './StepWrapper';

interface Props {}

const CreditCard: FCC<Props> = () => {
  return (
    <>
      <StepWrapper>
        <div className="container max-w-[508px]">
          <CreditCardTab />
          <div className="mx-auto mt-5 gap-3 rounded-sm p-5 shadow-md">
            <p className="text-title text-center text-2xl">Item Detail</p>
            <ItemDetail label="Currency conversion" value="1 BTC = 29,204.60 USD" />
            <ItemDetail label="Token Price" value="1.29 BTC/Token" />
            <ItemDetail label="Token Quantity" value="20" />
            <ItemDetail label="Token Amount" value="25.8 BTC ($ 753,478.68)" />
            <ItemDetail label="Brokerage Fee (0.05%)" value="0.0129 BTC ($ 376.73934)" />
            <Separator className="mb-3" />
            <ItemDetail amountItem label="Amount to pay" value="25.8129 BTC ($ 753,855.41934)" />
          </div>
        </div>
      </StepWrapper>
      <ActionCreditCard />
    </>
  );
};

export default CreditCard;
