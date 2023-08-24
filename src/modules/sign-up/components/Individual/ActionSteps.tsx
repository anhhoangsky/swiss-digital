import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

interface Props {}

const ActionSteps: FCC<Props> = () => {
  const { prevStep } = useSignUpStore();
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
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={() => {
              router.push('/profile');
            }}
            variant="ghost"
          >
            Skip
          </Button>
          <Button type="submit">Continue</Button>
        </div>
      </div>
    </>
  );
};

export default ActionSteps;
