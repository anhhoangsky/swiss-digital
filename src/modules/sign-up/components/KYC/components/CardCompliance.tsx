import React from 'react';

import { IconNotTick, IconTick } from '@/icons';

interface Props {
  title: string;
  content: string;
  isChoose: boolean;
  onClick: () => void;
}

function CardCompliance(props: Props) {
  const { title, content, isChoose, onClick } = props;

  if (isChoose) {
    return (
      <div
        onClick={onClick}
        className="border-primary-main relative flex cursor-pointer flex-col items-center justify-center rounded-md border-[2px] pb-[20px]  pl-[15px] pr-[15px] pt-[15px] shadow shadow-black/30 sm:w-[30%]"
      >
        <p className="text-title w-[50%] text-center text-base font-medium">{title}</p>

        <div className="mt-[45px] flex flex-row justify-center pl-[20px]">
          <IconTick />
          <p className="text-border ml-[10px] text-sm"> {content}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="relative flex cursor-pointer flex-col items-center justify-center rounded-md pb-[20px] pl-[15px] pr-[15px] pt-[15px] shadow shadow-black/30 sm:w-[30%]"
    >
      <p className="text-foreground w-[50%] text-center text-base font-medium">{title}</p>
      <div className="mt-[45px] flex flex-row justify-center pl-[20px]">
        <IconNotTick />
        <p className="text-border ml-[10px] marker:text-sm"> {content}</p>
      </div>
    </div>
  );
}

export default CardCompliance;
