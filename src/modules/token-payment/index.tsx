import React from 'react';

import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

import AcknowledgementStep from './components/AcknowledgementStep';
import PaymentCheckoutStep from './components/Checkout';
import InitiationStep from './components/InitiationStep';
import PaymentSuccessful from './PaymentSuccessful';

interface Props {}

const TokenPaymentPage: FCC<Props> = () => {
  const { current } = useTokenPaymentStore();
  return (
    <>
      <div className="flex h-full flex-col justify-between pb-8">
        {current === 'ACKNOWLEDGEMENT' && <AcknowledgementStep />}
        {current === 'INITIATION' && <InitiationStep />}
        {current === 'PAYMENT_MODE' && <PaymentCheckoutStep />}
        {current === 'SUCCESS' && <PaymentSuccessful />}
      </div>
    </>
  );
};

export default TokenPaymentPage;
