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
        className="border-primary-main relative flex cursor-pointer flex-col items-center justify-center rounded-md border-[2px] pb-[20px]  pl-[15px] pr-[15px] pt-[15px] shadow shadow-black/30 sm:w-[30%]"
      >
        <div className="border-primary-main absolute left-[12px] top-[12px] flex h-[20px] w-[20px] items-center justify-center rounded-[10px] border-2 p-[3px]">
          <div className="bg-primary-main h-[100%] w-[100%] rounded-[5px]" />
        </div>
        <p className="text-foreground w-[50%] text-center text-base font-medium">{title}</p>
        <p className="text-border mt-[60px] text-center text-sm"> {content}</p>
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
        className="border-primary-main absolute left-[12px] top-[12px] h-[20px] w-[20px] rounded-[10px] border-2"
      />
      <p className="text-foreground w-[50%] text-center text-base font-medium">{title}</p>
      <p className="text-border mt-[60px] text-center text-sm"> {content}</p>
    </div>
  );
}

export default CardVerifyEligibility;
