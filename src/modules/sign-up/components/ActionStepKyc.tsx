import React from 'react';

import { Button } from '@/components/ui/button';
import { useKYCVerify } from '@/stores/KYCVerifyStore';

import { TextProceedContinue } from './KYC/utils/constant';

interface IActionStep {
  functionBack: () => void;
  functionContinue: () => void;
  disabledContinue: boolean;
}

const ActionStepKyc = (props: IActionStep) => {
  const { functionBack, functionContinue, disabledContinue } = props;
  const { stepKyc } = useKYCVerify();

  return (
    <>
      <div className="flex justify-between">
        <Button variant="outline" onClick={functionBack}>
          Back
        </Button>
        <Button variant="filled" disabled={disabledContinue} onClick={functionContinue}>
          {TextProceedContinue[stepKyc]}
        </Button>
      </div>
    </>
  );
};

export default ActionStepKyc;
