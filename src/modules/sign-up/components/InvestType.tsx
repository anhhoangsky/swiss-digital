import React from 'react';

import { cn } from '@/lib/utils';
import type { IInvestType } from '@/stores/SignUpStore';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

interface Props {
  imgSrc: string;
  investType: 'individual' | 'corporate';
}

const InvestType: FCC<Props> = ({ imgSrc, investType }) => {
  const {
    setInvestType,
    states: { CHOOSE_TYPE },
  } = useSignUpStore();

  return (
    <>
      <div
        className="card flex cursor-pointer flex-col items-center gap-5 sm:gap-10"
        onClick={() => {
          setInvestType(investType);
        }}
      >
        <div
          className={cn('aspect-[0.8] w-[200px] justify-between py-5 shadow-md hover:shadow-lg', {
            'border-primary-main rounded-sm border-b-[7px]': (CHOOSE_TYPE as IInvestType)[investType],
          })}
        >
          <img src={imgSrc} alt="" className="object-cover" />
        </div>
        <p
          className={cn('text-2xl capitalize', {
            'text-primary-main font-bold': (CHOOSE_TYPE as IInvestType)[investType],
          })}
        >
          {investType}
        </p>
      </div>
    </>
  );
};

export default InvestType;
