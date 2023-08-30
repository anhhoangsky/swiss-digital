import React from 'react';

import { MainLayout } from '@/components/layouts';
import TokenListingPage from '@/modules/token-listing';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <TokenListingPage />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;
