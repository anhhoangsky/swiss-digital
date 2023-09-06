import Link from 'next/link';
import React from 'react';

import { Button } from '@/components/ui/button';
import type { FCC } from '@/types';

import DocumentItem from './components/DocumentItem';
import HoldingsDetailTable from './components/HoldingsDetailTable';
import InvestmentDetailsTable from './components/InvestmentDetailsTable';
import OrderHistoryTable from './components/OrderHistoryTable';
import TokenDetailSlider from './components/TokenDetailSlider';
import TokenDetailTable from './components/TokenDetailTable';

interface Props {}

const TokenDetailPage: FCC<Props> = () => {
  return (
    <div className="mx-8 mt-5">
      <div className="flex justify-between">
        <h1 className="text-3xl">The Hashgraph Association</h1>
      </div>
      <div className="mt-5 flex justify-between">
        <h1 className="text-xl">The Hashgraph Association T1</h1>
        <Link href="/token-payment" legacyBehavior passHref>
          <Button variant="filled" className="px-6 py-2">
            Buy
          </Button>
        </Link>
      </div>
      <div className="mt-6">
        <TokenDetailSlider />
        <h1 className="mt-6 text-xl">Token Description</h1>
        <p className="text-border text-sm">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatu Duis aute
          irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatu Duis aute irure
          dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatu Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatu Duis aute irure dolor in.
        </p>
      </div>
      <div className="mt-6 flex justify-center">
        <div className="w-full md:w-1/2">
          <HoldingsDetailTable />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-5 sm:flex-nowrap">
        <div className="w-full sm:w-1/2">
          <TokenDetailTable />
        </div>
        <div className="w-full sm:w-1/2">
          <InvestmentDetailsTable />
        </div>
      </div>
      <p className="text-border my-5 text-center text-sm">
        My Narrative Token 1 is regulated and approved by the Financial Market Authority (FMA) in Liechtenstein and part
        of European Economic Area (EEA)
      </p>
      <div className="mt-6 flex justify-center">
        <OrderHistoryTable />
      </div>
      <h2 className="text-foreground mt-6 text-2xl">Documents</h2>
      <div className="mb-8 flex flex-col gap-5">
        <DocumentItem title="The Hashgraph Association Brochure" />
        <DocumentItem title="Investors Prospectus" />
        <DocumentItem title="Subscription Booklet" />
      </div>
    </div>
  );
};

export default TokenDetailPage;
