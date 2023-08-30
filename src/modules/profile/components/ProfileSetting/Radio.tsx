import React from 'react';

import { cn } from '@/lib/utils';
import type { FCC } from '@/types';

interface Props {
  label: 'male' | 'female';
  checked: boolean;
  onClick: (gender: 'male' | 'female') => void;
}

const Radio: FCC<Props> = ({ label, checked, onClick }) => {
  return (
    <>
      <div
        className="border-input flex h-12 w-40 cursor-pointer items-center gap-3 rounded-sm border px-3"
        onClick={() => onClick(label)}
      >
        <div
          className={cn(
            'rounded-haft border-primary-main flex h-6 w-6 items-center justify-center border-[3px] p-[3px]',
            checked ? 'border-primary-main' : 'border-input'
          )}
        >
          {checked && <div className="bg-primary-main rounded-haft h-full w-full"></div>}
        </div>
        <p className="capitalize">{label}</p>
      </div>
    </>
  );
};

export default Radio;
