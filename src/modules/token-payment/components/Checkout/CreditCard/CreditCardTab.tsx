import React, { useState } from 'react';

import { Add } from '@/icons';
import { cn } from '@/lib/utils';
import type { IPaymentMode } from '@/stores/TokenPaymentStore';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

import AddCardModal from './AddCardModal';
import CreditCardItem from './CreditCardItem';

interface Props {}

const CreditCardTab: FCC<Props> = () => {
  const {
    states: { PAYMENT_MODE },
    setDefaultCreditCard,
  } = useTokenPaymentStore();
  const [open, setOpen] = useState(false);

  const handleChoseCard = (cardNumber: string) => {
    setDefaultCreditCard(cardNumber);
  };

  return (
    <>
      <div className="mx-3">
        <div
          className={cn(
            'text-primary-main mb-2 flex cursor-pointer items-center rounded-sm px-[143px] py-5 shadow-md hover:shadow-lg',
            (PAYMENT_MODE as IPaymentMode).creditCards.length > 0 && 'px-3 text-left shadow-none'
          )}
          onClick={() => setOpen(true)}
        >
          <Add />
          <p className="text-sm font-medium">Add New Credit Card</p>
        </div>
        {(PAYMENT_MODE as IPaymentMode).creditCards.map((item, index) => {
          return (
            <CreditCardItem
              key={index}
              item={item}
              onClick={() => {
                handleChoseCard(item.cardNumber);
              }}
              checked={item.isDefault}
            />
          );
        })}
      </div>
      {open && (
        <AddCardModal
          onClose={() => {
            setOpen(false);
          }}
        />
      )}
    </>
  );
};

export default CreditCardTab;
