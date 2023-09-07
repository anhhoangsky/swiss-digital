import React from 'react';

import type { FCC } from '@/types';

import PortfolioTable from './components/PortfolioTable';
import SearchBox from './components/SearchBox';

interface Props {}

const PortfolioPage: FCC<Props> = () => {
  return (
    <div className="mx-8 mt-5">
      <div className="flex flex-col justify-between sm:flex-row">
        <h1 className="text-3xl">Portfolio</h1>
        <SearchBox />
      </div>
      <div className="my-6">
        <PortfolioTable />
      </div>
    </div>
  );
};

export default PortfolioPage;
