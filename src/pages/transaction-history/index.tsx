import React from 'react';

import { MainLayout } from '@/components/layouts';
import TransactionHistory from '@/modules/transaction-history';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <TransactionHistory />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;
