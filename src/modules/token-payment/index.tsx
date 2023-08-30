import React from 'react';

import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

import AcknowledgementStep from './components/AcknowledgementStep';
import InitiationStep from './components/InitiationStep';

interface Props {}

const TokenPaymentPage: FCC<Props> = () => {
  const { current } = useTokenPaymentStore();
  return (
    <>
      <div className="flex h-full flex-col justify-between pb-8">
        {current === 'ACKNOWLEDGEMENT' && <AcknowledgementStep />}
        {current === 'INITIATION' && <InitiationStep />}
      </div>
    </>
  );
};

export default TokenPaymentPage;
