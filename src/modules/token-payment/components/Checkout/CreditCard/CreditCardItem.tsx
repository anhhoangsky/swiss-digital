import React, { useState } from 'react';

import { Visa } from '@/icons';
import { cn } from '@/lib/utils';
import { type ICreditCard } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

import EditCardModal from './EditCardModal';
import RemoveCardModal from './RemoveCardModal';

interface Props {
  checked?: boolean;
  item: ICreditCard;
  onClick: (label: string) => void;
}

const CreditCardItem: FCC<Props> = ({ checked, item, onClick }) => {
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const handleRemoveCard = () => {
    setOpenDeleteModal(true);
  };
  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
  };
  const handleCloseEditModal = () => {
    setOpenEditModal(false);
  };
  const handleEditCard = () => {
    setOpenEditModal(true);
  };

  return (
    <>
      <div
        className="border-input text-foreground mt-2 flex items-center justify-center gap-2 rounded-sm border-[2px] px-6 py-5"
        onClick={() => onClick(item?.cardNumber)}
      >
        <div
          className={cn(
            'rounded-haft border-primary-main flex h-6 w-6 cursor-pointer items-center justify-center border-[3px] p-[3px]'
          )}
        >
          {checked && <div className="bg-primary-main rounded-haft h-full w-full"></div>}
        </div>
        <div className="flex w-full justify-between">
          <div className="flex cursor-pointer items-center gap-4" onClick={() => onClick(item?.cardNumber)}>
            <Visa />
            <div>
              <p className="text-sm">
                VISA ending with {item?.cardNumber.substring(Number(item?.cardNumber.length) - 4)}
              </p>
              <p className="text-sm">Exp: {item?.cardExpiry}</p>
            </div>
          </div>
          <div className="flex gap-1">
            <p
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                handleEditCard();
              }}
            >
              Edit
            </p>
            |
            <p
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveCard();
              }}
            >
              Delete
            </p>
          </div>
        </div>
      </div>
      {openDeleteModal && <RemoveCardModal onClose={handleCloseDeleteModal} cardNumber={item?.cardNumber} />}
      {openEditModal && <EditCardModal onClose={handleCloseEditModal} cardNumber={''} />}
    </>
  );
};

export default CreditCardItem;
