import React from 'react';

import type { FCC } from '@/types';

interface Props {
  label: string;
  value: string;
  amountItem?: boolean;
}

const ItemDetail: FCC<Props> = ({ label, value, amountItem }) => {
  return amountItem ? (
    <div className="mb-3 flex justify-between sm:mb-1">
      <p className="text-primary-main text-sm">{label}</p>
      <p className="text-primary-main font-bold">{value}</p>
    </div>
  ) : (
    <div className="mb-3 flex justify-between sm:mb-1">
      <p className="text-foreground text-sm">{label}</p>
      <p className="text-title">{value}</p>
    </div>
  );
};

export default ItemDetail;
