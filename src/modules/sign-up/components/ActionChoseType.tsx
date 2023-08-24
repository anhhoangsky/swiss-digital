import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

interface Props {}

const ActionChoseType: FCC<Props> = () => {
  const { prevStep, nextStep } = useSignUpStore();
  const router = useRouter();
  return (
    <>
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => {
            // prevStep();
          }}
        >
          Back
        </Button>
        <div className="flex gap-2">
          <Button
            onClick={() => {
              nextStep();
            }}
          >
            Continue
          </Button>
        </div>
      </div>
    </>
  );
};

export default ActionChoseType;
