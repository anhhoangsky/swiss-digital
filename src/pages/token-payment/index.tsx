import React from 'react';

import PaymentLayout from '@/components/layouts/PaymentLayout';
import TokenPaymentPage from '@/modules/token-payment';
import type { NextPageWithLayout } from '@/types';

const IndexPage: NextPageWithLayout = () => {
  return (
    <div className="container">
      <TokenPaymentPage />
    </div>
  );
};

export default IndexPage;

IndexPage.getLayout = (page) => <PaymentLayout>{page}</PaymentLayout>;
