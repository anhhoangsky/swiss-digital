import React from 'react';

import { Button } from '@/components/ui/button';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

interface Props {}

const ActionPersonalInformation: FCC<Props> = () => {
  const { prevStep } = useSignUpStore();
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

        <Button type="submit">Continue</Button>
      </div>
    </>
  );
};

export default ActionPersonalInformation;
