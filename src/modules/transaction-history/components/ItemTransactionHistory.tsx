import React from 'react';

import { ArrowRight } from '@/icons';
import type { FCC } from '@/types';

interface Props {
  time: string;
  title: string;
  quantity: string;
  unitPrice: string;
  totalPrice: string;
}

const ItemTransactionHistory: FCC<Props> = (props: Props) => {
  const { time = '', title = '', quantity = '', unitPrice = '', totalPrice = '' } = props;
  return (
    <div className="border-primary-foreground cursor-pointer border-b-[1px] pb-[10px] pl-[20px] pr-[20px] pt-[10px]">
      <p className="text-sm text-[#80888F]">{time}</p>
      <div className="mt-[5px] flex flex-col justify-between md:flex-row md:items-center">
        <p>{title}</p>
        <div className="flex flex-row md:flex-col">
          <p className="mr-[10px] md:hidden">Quantity:</p>
          <p>{quantity}</p>
          <p className="invisible md:visible">Quantity</p>
        </div>
        <div className="flex flex-row md:flex-col">
          <p className="mr-[10px] md:hidden">Unit Price:</p>
          <p>{unitPrice}</p>
          <p className="invisible md:visible">Unit Price</p>
        </div>
        <div className="flex flex-row md:flex-col">
          <p className="mr-[10px] md:hidden">Total Price:</p>
          <p>{totalPrice}</p>
          <p className="invisible md:visible">Total Price</p>
        </div>
        <ArrowRight className="invisible md:visible" />
      </div>
    </div>
  );
};

export default ItemTransactionHistory;
