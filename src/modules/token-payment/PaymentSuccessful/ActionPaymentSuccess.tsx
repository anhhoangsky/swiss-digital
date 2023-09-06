import { Download } from 'lucide-react';
import { useRouter } from 'next/router';
import React from 'react';

import { Button } from '@/components/ui/button';
import type { IAcknowledgement } from '@/stores/TokenPaymentStore';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

interface Props {}

const ActionPaymentSuccess: FCC<Props> = () => {
  const {
    states: { ACKNOWLEDGEMENT },
    reset,
    nextStep,
  } = useTokenPaymentStore();
  const router = useRouter();
  return (
    <>
      <div className="mx-auto mr-0 w-1/2">
        <div className="flex justify-between">
          <Button
            variant="outline"
            className="-translate-x-1/2"
            onClick={() => {
              // prevStep();
            }}
          >
            <div className="flex items-center gap-2">
              <Download />
              Download Receipt
            </div>
          </Button>
          <div className="flex gap-2">
            <Button
              disabled={!(ACKNOWLEDGEMENT as IAcknowledgement).isTicked}
              onClick={async () => {
                await router.push('/portfolio');
                reset();
              }}
              variant="filled"
            >
              Go to Portfolio
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ActionPaymentSuccess;
