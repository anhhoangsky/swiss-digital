import type { ReactNode } from 'react';
import React from 'react';

import type { FCC } from '@/types';

import Footer from './components/Footer';

interface Props {
  children: ReactNode;
}

const SignUpLayout: FCC<Props> = ({ children }) => {
  return (
    <>
      <div className="overflow-clip">
        <main className="min-h-[calc(100vh-var(--footer-h)-var(--header-h))] pt-[var(--header-h)]">{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default SignUpLayout;
