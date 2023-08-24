import React from 'react';

import SignUpLayout from '@/components/layouts/SignUpLayout';
import SignUpPage from '@/modules/sign-up';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <SignUpPage />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <SignUpLayout>{page}</SignUpLayout>;
