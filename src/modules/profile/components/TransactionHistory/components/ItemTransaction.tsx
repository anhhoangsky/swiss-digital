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

const ItemTransaction: FCC<Props> = (props: Props) => {
  const { time = '', title = '', quantity = '', unitPrice = '', totalPrice = '' } = props;
  return (
    <div className="border-b-[1px] border-[#EBEBEB] pb-[10px] pl-[20px] pr-[20px] pt-[10px]">
      <p className="text-sm text-[#80888F]">{time}</p>
      <div className="mt-[5px] flex flex-col justify-between md:flex-row md:items-center">
        <p>{title}</p>
        <div>
          <p>{quantity}</p>
          <p>Quantity</p>
        </div>
        <div>
          <p>{unitPrice}</p>
          <p>Unit Price</p>
        </div>
        <div>
          <p>{totalPrice}</p>
          <p>Total Price</p>
        </div>
        <ArrowRight className="invisible md:visible" />
      </div>
    </div>
  );
};

export default ItemTransaction;
