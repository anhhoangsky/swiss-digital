import React from 'react';

import { MainLayout } from '@/components/layouts';
import NewsPage from '@/modules/news';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <NewsPage />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;
