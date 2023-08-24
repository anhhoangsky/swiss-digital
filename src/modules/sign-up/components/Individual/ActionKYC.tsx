import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

interface Props {}

const ActionKYC: FCC<Props> = () => {
  const { current, nextStep, prevStep } = useSignUpStore();
  const router = useRouter();
  return (
    <>
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => {
            prevStep();
          }}
        >
          Back
        </Button>
        <Button
          onClick={() => {
            nextStep();
          }}
        >
          Start Verification
        </Button>
      </div>
    </>
  );
};

export default ActionKYC;
