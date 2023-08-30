import React from 'react';

import { Radio } from '@/icons';
import type { IPaymentInitiation } from '@/stores/TokenPaymentStore';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

interface Props {
  label: string;
  value: '12years' | '24years' | 'lifetime';
  onClick: (label: '12years' | '24years' | 'lifetime') => void;
}

const RadioItem: FCC<Props> = ({ label, onClick, value }) => {
  const {
    states: { INITIATION },
  } = useTokenPaymentStore();
  return (
    <div
      className="flex cursor-pointer items-center gap-2 rounded-sm px-5 py-4 shadow-md"
      onClick={() => onClick(value)}
    >
      <div className="flex items-center gap-2">
        <div>
          <Radio checked={value === (INITIATION as IPaymentInitiation).time} />
        </div>
        <p>{label}</p>
      </div>
    </div>
  );
};

export default RadioItem;
