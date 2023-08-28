import { Copy } from 'lucide-react';
import React from 'react';

import { useCopy } from '@/hooks/useCopy';
import type { FCC } from '@/types';

interface Props {}

const AccountId: FCC = (props: Props) => {
  const [copied, copy] = useCopy();

  const handleCopy = () => {
    copy('0.0.4256545');
  };
  return (
    <div className="w-full">
      <p className="mb-[5px] text-xs font-normal">Hedera Account ID</p>
      <div className="flex flex-row items-center justify-between rounded-md border-[1px] border-[#B4B4B4] bg-[#E9E9E9] p-[13px]">
        <p>0.0.4256545</p>
        <Copy className="cursor-pointer" onClick={handleCopy} />
      </div>
    </div>
  );
};

export default AccountId;
