import React from 'react';

import { Document, OpenInNew } from '@/icons';
import { cn } from '@/lib/utils';
import type { FCC } from '@/types';

interface Props {
  title: string;
  className?: string;
}

const DocumentItem: FCC<Props> = ({ title, className }) => {
  return (
    <div className="flex flex-row items-center justify-between rounded-sm py-4 pl-4 pr-5 shadow-md">
      <div className="flex items-center gap-2">
        <Document />
        <p className={cn('text-border', className)}>{title}</p>
      </div>
      <OpenInNew className="cursor-pointer" />
    </div>
  );
};

export default DocumentItem;
