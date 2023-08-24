import React from 'react';

interface Props {
  title: string;
  content: string;
  isChoose: boolean;
  onClick: () => void;
}

function CardVerifyEligibility(props: Props) {
  const { title, content, isChoose, onClick } = props;

  if (isChoose) {
    return (
      <div
        onClick={onClick}
        className="relative flex cursor-pointer flex-col items-center justify-center rounded-md border-[2px] border-[#00A7E1] pb-[20px]  pl-[15px] pr-[15px] pt-[15px] shadow shadow-black/30 sm:w-[30%]"
      >
        <div className="absolute left-[12px] top-[12px] flex h-[20px] w-[20px] items-center justify-center rounded-[10px] border-2 border-[#00A7E1] p-[3px]">
          <div className="h-[100%] w-[100%] rounded-[5px] bg-[#00A7E1]" />
        </div>
        <p className="w-[50%] text-center text-base font-medium text-[#585858]">{title}</p>
        <p className="mt-[60px] text-center text-sm text-[#74777A]"> {content}</p>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="relative flex cursor-pointer flex-col items-center justify-center rounded-md pb-[20px] pl-[15px] pr-[15px] pt-[15px] shadow shadow-black/30 sm:w-[30%]"
    >
      <div
        onClick={onClick}
        className="absolute left-[12px] top-[12px] h-[20px] w-[20px] rounded-[10px] border-2 border-[#00A7E1]"
      />
      <p className="w-[50%] text-center text-base font-medium text-[#585858]">{title}</p>
      <p className="mt-[60px] text-center text-sm text-[#74777A]"> {content}</p>
    </div>
  );
}

export default CardVerifyEligibility;
