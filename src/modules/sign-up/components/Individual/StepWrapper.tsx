import React from 'react';

import type { FCC } from '@/types';

interface Props {
  children: React.ReactNode;
}

const StepWrapper: FCC<Props> = ({ children }) => {
  return (
    <div className="flex min-h-[calc(100vh-var(--footer-h)-var(--footer-h)-var(--footer-h)-var(--header-h))] flex-col justify-between">
      {children}
    </div>
  );
};

export default StepWrapper;
