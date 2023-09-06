import React from 'react';

import { useCopy } from '@/hooks/useCopy';
import { Copy, Successful } from '@/icons';
import type { IAcknowledgement } from '@/stores/TokenPaymentStore';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

import ItemDetail from '../components/Checkout/CreditCard/ItemDetail';
import StepWrapper from '../components/StepWrapper';
import ActionPaymentSuccess from './ActionPaymentSuccess';

interface Props {}

const PaymentSuccessful: FCC<Props> = () => {
  const {
    setTicked,
    states: { ACKNOWLEDGEMENT },
  } = useTokenPaymentStore();

  const [copied, copy] = useCopy();

  const handleCopy = (value: string) => {
    copy(value);
  };

  const handleTick = () => {
    setTicked(!(ACKNOWLEDGEMENT as IAcknowledgement).isTicked);
  };
  return (
    <>
      <StepWrapper>
        <div className="container mt-5 max-w-[510px] rounded-sm py-5 shadow-md">
          <div className="flex flex-col items-center px-10">
            <Successful className="rounded-haft border-success-light h-24 w-24 border-[24px]" />
            <h1 className="my-5 text-2xl">Payment Successful!</h1>
          </div>
          <div className="w-full border-b border-dashed"></div>
          <div className="mt-5 w-full rounded-sm px-10">
            <ItemDetail
              label="Transaction Number"
              value="0000874365324687"
              icon={
                <Copy
                  className="text-primary-main cursor-pointer"
                  onClick={() => {
                    handleCopy('0000874365324687');
                  }}
                />
              }
            />
            <ItemDetail label="Transaction Time" value="22 Mar 2023, 14:30" />
            <ItemDetail label="Payment Method" value="Credit Card" />
            <ItemDetail label="Token" value="ISIN XY 12345 (12-Yrs)" />
            <ItemDetail label="Token Price" value="1.29 BTC/Token" />
            <ItemDetail label="Token Quantity" value="20" />
            <ItemDetail label="Token Amount" value="$ 753,478.68 (25.8 BTC)" />
            <ItemDetail label="Brokerage Fee (0.05%)" value="$ 376.73 (0.0129 BTC)" />
            <div className="mb-2 w-full border-b border-dashed"></div>
            <ItemDetail amountItem label="Amount to pay" value="$ 753,855.41 (25.8129 BTC )" />
          </div>
        </div>
      </StepWrapper>
      <ActionPaymentSuccess />
    </>
  );
};

export default PaymentSuccessful;
