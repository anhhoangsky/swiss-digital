import React from 'react';

import { MainLayout } from '@/components/layouts';
import ProfilePage from '@/modules/profile';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <ProfilePage />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;
