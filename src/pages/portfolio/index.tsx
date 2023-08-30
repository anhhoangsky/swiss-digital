import React from 'react';

import { MainLayout } from '@/components/layouts';
import PortfolioPage from '@/modules/portfolio';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <PortfolioPage />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;
