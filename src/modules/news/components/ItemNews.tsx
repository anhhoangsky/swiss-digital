import React from 'react';

import type { FCC } from '@/types';

interface Props {
  time: string;
  title: string;
  content: string;
  index: number;
  onClick: () => void;
}

const ItemNews: FCC<Props> = (props: Props) => {
  const { time, title, content, index, onClick } = props;

  return (
    <div
      onClick={onClick}
      className={`flex cursor-pointer flex-row justify-between pb-[10px] pl-5 pr-5 pt-[10px] ${
        index % 2 === 0 ? 'bg-[#00A7E114]' : 'bg-background'
      }`}
    >
      <div className="max-w-[80%]">
        <p className="cursor-pointer text-xs md:text-base">{title}</p>
        <p className="cursor-pointer text-xs md:text-sm">{content}</p>
      </div>
      <p className="cursor-pointer text-[10px] md:text-xs">{time}</p>
    </div>
  );
};

export default ItemNews;
