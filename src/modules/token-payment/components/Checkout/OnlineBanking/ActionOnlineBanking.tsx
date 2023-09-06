import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

interface Props {}

const ActionOnlineBanking: FCC<Props> = () => {
  const {
    states: { PAYMENT_MODE },
    success,
    prevStep,
  } = useTokenPaymentStore();
  const router = useRouter();
  return (
    <>
      <div className="mt-4 flex justify-between sm:mt-0">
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
            onClick={() => {
              success();
            }}
            variant="filled"
          >
            Continue
          </Button>
        </div>
      </div>
    </>
  );
};

export default ActionOnlineBanking;
