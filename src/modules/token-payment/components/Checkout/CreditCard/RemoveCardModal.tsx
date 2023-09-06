import React from 'react';

import ModalWrapper from '@/components/ModalWrapper';
import { Button } from '@/components/ui/button';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

interface Props {
  onClose: () => void;
  cardNumber: string;
}

const RemoveCardModal: FCC<Props> = ({ onClose, cardNumber }) => {
  const { removeCreditCard } = useTokenPaymentStore();

  return (
    <ModalWrapper>
      <div className="min-w-[506px] p-6">
        <p className="text-2xl">Remove this credit card ?</p>
        <div className="mt-6 flex justify-between">
          <Button
            variant="outline"
            onClick={() => {
              onClose();
            }}
          >
            Cancel
          </Button>
          <Button
            variant="filled"
            onClick={() => {
              removeCreditCard(cardNumber);
              onClose();
            }}
          >
            Confirm
          </Button>
        </div>
      </div>
    </ModalWrapper>
  );
};

export default RemoveCardModal;
