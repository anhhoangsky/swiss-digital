import React from 'react';

import SearchBox from '@/modules/transaction-history/components/SearchBox';

import FilterForm from './components/FilterForm';
import ListTransactionHistory from './components/ListTransactionHistory';

interface Props {}

function TransactionHistory(props: Props) {
  return (
    <div className="py-[20px]">
      <div className="flex flex-col justify-between md:flex-row">
        <p className="pb-[10px] text-[28px] font-normal md:pb-0">Transaction History</p>
        <SearchBox />
      </div>
      <div className="flex flex-col justify-between lg:flex-row">
        <FilterForm />
        <ListTransactionHistory />
      </div>
    </div>
  );
}

export default TransactionHistory;
