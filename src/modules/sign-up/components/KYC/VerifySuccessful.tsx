import React from 'react';

import { Successful } from '@/icons';

const VerifySuccessful = () => {
  return (
    <div className="flex h-full flex-col items-center  pl-[15%] pr-[15%] pt-[5%]">
      <p className="text-xl">Verification Completed</p>
      <Successful className="mt-[20px]" />
      <p className="mt-[20px] text-center text-4xl font-medium sm:text-left">Verification Successful</p>
      <p className="mt-[20px] text-center text-base sm:text-left">You’ve completed the KYC Verification process!</p>
    </div>
  );
};

export default VerifySuccessful;
