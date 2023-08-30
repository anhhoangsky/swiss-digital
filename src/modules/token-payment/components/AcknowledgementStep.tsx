import React from 'react';

import DocumentItem from '@/modules/token-detail/components/DocumentItem';
import type { IAcknowledgement } from '@/stores/TokenPaymentStore';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

import ActionAcknowledgement from './ActionAcknowledgement';
import CheckTerms from './CheckTerms';
import StepWrapper from './StepWrapper';

interface Props {}

const AcknowledgementStep: FCC<Props> = () => {
  const {
    setTicked,
    states: { ACKNOWLEDGEMENT },
  } = useTokenPaymentStore();

  const handleTick = () => {
    setTicked(!(ACKNOWLEDGEMENT as IAcknowledgement).isTicked);
  };
  return (
    <>
      <StepWrapper>
        <h1 className="mt-5 text-3xl">The Hashgraph Association</h1>
        <div className="flex flex-col items-center">
          <h1 className="my-5 text-2xl">Document Acknowledgement</h1>
        </div>
        <div className="mb-8 flex flex-col gap-5 sm:mx-44">
          <DocumentItem className="text-foreground font-medium" title="The Hashgraph Association Brochure" />
          <DocumentItem className="text-foreground font-medium" title="Investors Prospectus" />
          <DocumentItem className="text-foreground font-medium" title="Subscription Booklet" />
          <CheckTerms isChoose={(ACKNOWLEDGEMENT as IAcknowledgement).isTicked} onClick={handleTick} />
        </div>
      </StepWrapper>
      <ActionAcknowledgement />
    </>
  );
};

export default AcknowledgementStep;
