import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import type { IAcknowledgement } from '@/stores/TokenPaymentStore';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

interface Props {}

const ActionAcknowledgement: FCC<Props> = () => {
  const {
    states: { ACKNOWLEDGEMENT },
    nextStep,
  } = useTokenPaymentStore();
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
            disabled={!(ACKNOWLEDGEMENT as IAcknowledgement).isTicked}
            onClick={() => {
              nextStep();
            }}
            variant="filled"
          >
            Proceed to Payment
          </Button>
        </div>
      </div>
    </>
  );
};

export default ActionAcknowledgement;
