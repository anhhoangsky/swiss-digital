import React from 'react';

import type { FCC } from '@/types';

import ItemTransaction from './components/ItemTransaction';
import { transactions } from './utils/constant';

interface Props {}

const TransactionHistory: FCC = (props: Props) => {
  return (
    <div>
      <p className="m-[20px] text-2xl">Transaction History</p>
      {transactions.map((item) => {
        const { time = '', title = '', quantity = '', unitPrice = '', totalPrice = '' } = item;
        return (
          <ItemTransaction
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

export default TransactionHistory;
