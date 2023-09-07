import React from 'react';

import type { FCC } from '@/types';

import SearchBox from './components/SearchBox';
import PortfolioTable from './components/TokenListingTable';

interface Props {}

const TokenListingPage: FCC<Props> = () => {
  return (
    <div className="mx-8 mt-5">
      <div className="flex flex-col justify-between sm:flex-row">
        <h1 className="text-3xl">Token Listing</h1>
        <SearchBox />
      </div>
      <div className="mt-6">
        <PortfolioTable />
      </div>
    </div>
  );
};

export default TokenListingPage;
