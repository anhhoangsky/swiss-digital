import React from 'react';

import { MainLayout } from '@/components/layouts';
import TokenDetailPage from '@/modules/token-detail';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <TokenDetailPage />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;
