import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import type { IPaymentMode } from '@/stores/TokenPaymentStore';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

interface Props {}

const ActionCreditCard: FCC<Props> = () => {
  const {
    states: { PAYMENT_MODE },
    nextStep,
    prevStep,
    success,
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
            disabled={(PAYMENT_MODE as IPaymentMode).creditCards.findIndex((item) => item.isDefault) === -1}
            onClick={() => {
              success();
            }}
            variant="filled"
          >
            Pay $ 13685
          </Button>
        </div>
      </div>
    </>
  );
};

export default ActionCreditCard;
