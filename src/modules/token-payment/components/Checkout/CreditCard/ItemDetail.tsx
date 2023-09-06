import React from 'react';

import type { FCC } from '@/types';

interface Props {
  label: string;
  value: string;
  amountItem?: boolean;
  icon?: React.ReactNode;
}

const ItemDetail: FCC<Props> = ({ label, value, amountItem, icon }) => {
  return amountItem ? (
    <div className="mb-3 flex justify-between sm:mb-1">
      <p className="text-primary-main text-sm">{label}</p>
      <p className="text-primary-main font-bold">
        {value}
        {icon}
      </p>
    </div>
  ) : (
    <div className="mb-3 flex justify-between sm:mb-1">
      <p className="text-foreground text-sm">{label}</p>
      <p className="text-title flex gap-2">
        {value} {icon}
      </p>
    </div>
  );
};

export default ItemDetail;
