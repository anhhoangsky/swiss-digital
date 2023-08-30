import React from 'react';

import { Button } from '@/components/ui/button';
import { useKYCVerify } from '@/stores/KYCVerifyStore';
import { useSignUpStore } from '@/stores/SignUpStore';

import { KYCStep, TextProceedContinue } from './KYC/utils/constanst';

const ActionStepKyc = () => {
  const { stepKyc, setStepKyc } = useKYCVerify();
  const { prevStep, nextStep } = useSignUpStore();
  const { cardCompliance, cardEligibility } = useKYCVerify();

  const FunctionContinue = () => {
    if (stepKyc === KYCStep.Eligibility) {
      setStepKyc('ComplianceAcceptance');
      return;
    }

    if (stepKyc === KYCStep.ComplianceAcceptance) {
      setStepKyc('VerificationSuccessful');
      return;
    }
    nextStep();
  };

  const FunctionBack = () => {
    if (stepKyc === KYCStep.VerificationSuccessful) {
      setStepKyc('ComplianceAcceptance');
      return;
    }

    if (stepKyc === KYCStep.ComplianceAcceptance) {
      setStepKyc('Eligibility');
      return;
    }
    prevStep();
  };

  const disabledContinue =
    (stepKyc === KYCStep.Eligibility && !cardEligibility) ||
    (stepKyc === KYCStep.ComplianceAcceptance && !cardCompliance);

  return (
    <>
      <div className="flex justify-between">
        <Button variant="outline" onClick={FunctionBack}>
          Back
        </Button>
        <Button variant="filled" disabled={disabledContinue} onClick={FunctionContinue}>
          {TextProceedContinue[stepKyc]}
        </Button>
      </div>
    </>
  );
};

export default ActionStepKyc;
