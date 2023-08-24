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
        className="relative flex cursor-pointer flex-col items-center justify-center rounded-md border-[2px] border-[#00A7E1] pb-[20px]  pl-[15px] pr-[15px] pt-[15px] shadow shadow-black/30 sm:w-[30%]"
      >
        <p className="w-[50%] text-center text-base font-medium text-[#585858]">{title}</p>

        <div className="mt-[45px] flex flex-row items-center justify-center pl-[20px]">
          <IconTick />
          <p className="text-sm text-[#74777A]"> {content}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="relative flex cursor-pointer flex-col items-center justify-center rounded-md pb-[20px] pl-[15px] pr-[15px] pt-[15px] shadow shadow-black/30 sm:w-[30%]"
    >
      <p className="w-[50%] text-center text-base font-medium text-[#585858]">{title}</p>
      <div className="mt-[45px] flex flex-row items-center justify-center pl-[20px]">
        <IconNotTick />
        <p className="text-sm text-[#74777A]"> {content}</p>
      </div>
    </div>
  );
}

export default CardCompliance;
