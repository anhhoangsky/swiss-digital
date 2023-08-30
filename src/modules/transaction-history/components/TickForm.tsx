import React from 'react';

import { IconNotTick, IconTick } from '@/icons';
import type { FCC } from '@/types';

interface Props {
  title: string;
  isTick: boolean;
  onClick: (title: string) => void;
}

const TickForm: FCC<Props> = (props: Props) => {
  const { title, isTick = false, onClick } = props;

  return (
    <div onClick={() => onClick(title)} className="mb-[10px] flex cursor-pointer flex-row items-center">
      {isTick ? (
        <IconTick className="mr-[10px] flex items-center justify-center" />
      ) : (
        <IconNotTick className="mr-[10px] flex items-center justify-center" />
      )}
      <p>{title}</p>
    </div>
  );
};

export default TickForm;
