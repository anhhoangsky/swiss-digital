import React from 'react';

import type { FCC } from '@/types';

import { transactions } from '../utils/constants';
import ItemTransactionHistory from './ItemTransactionHistory';

interface Props {}

const ListTransactionHistory: FCC<Props> = (props: Props) => {
  return (
    <div className="col-span-5 mt-5 w-[100%] rounded-sm shadow-md lg:col-span-4 lg:w-[78%]">
      {transactions.map((item) => {
        const { time = '', title = '', quantity = '', unitPrice = '', totalPrice = '' } = item;
        return (
          <ItemTransactionHistory
            time={time}
            title={title}
            quantity={quantity}
            unitPrice={unitPrice}
            totalPrice={totalPrice}
          />
        );
      })}
    </div>
  );
};

export default ListTransactionHistory;
