import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

interface Props {}

const ActionSteps: FCC<Props> = () => {
  const { prevStep, reset } = useSignUpStore();
  const router = useRouter();
  return (
    <>
      <div className="flex justify-end">
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={async () => {
              await router.push('/profile');
              reset();
            }}
            variant="ghost"
          >
            Skip
          </Button>
          <Button variant="filled" type="submit">
            Continue
          </Button>
        </div>
      </div>
    </>
  );
};

export default ActionSteps;
