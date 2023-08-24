import React from 'react';

import type { FCC } from '@/types';

import ActionChoseType from './ActionChoseType';
import StepWrapper from './Individual/StepWrapper';
import InvestType from './InvestType';

interface Props {}

const ChoseInvestorsTypeStep: FCC<Props> = () => {
  return (
    <>
      <StepWrapper>
        <div className="min-h-[calc(100vh-var(--footer-h)-var(--footer-h)-var(--header-h))]">
          <div className="mb-[71px] flex flex-col items-center">
            <h1 className="text-[28px]">Create your account</h1>
          </div>
          <div className="flex flex-col items-center gap-5">
            <h3 className="text-2xl">I am a</h3>
            <div className="flex gap-2 sm:gap-12">
              <InvestType imgSrc="/images/common/Hands Show.png" investType="individual" />
              <InvestType imgSrc="/images/common/Hands Show Corporate.png" investType="corporate" />
            </div>
          </div>
        </div>
        <ActionChoseType />
      </StepWrapper>
    </>
  );
};

export default ChoseInvestorsTypeStep;
