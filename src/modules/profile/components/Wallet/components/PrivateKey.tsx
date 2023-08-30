import { Copy } from 'lucide-react';
import React from 'react';

import { useCopy } from '@/hooks/useCopy';
import Eyes from '@/icons/Eyes';
import type { FCC } from '@/types';

interface Props {
  isSecrect: boolean;
  setIsSecrect: (isSecrect: boolean) => void;
  setOpenModalEnterPW: (openModal: boolean) => void;
}

const PrivateKey: FCC<Props> = (props: Props) => {
  const { isSecrect, setIsSecrect, setOpenModalEnterPW } = props;
  const [copied, copy] = useCopy();
  const handleCopy = () => {
    copy('1234-1313-13254-3135-465431');
  };

  const handleOpenModal = () => {
    setOpenModalEnterPW(true);
  };

  const handleHidePrivateKey = () => {
    setIsSecrect(true);
  };
  return (
    <div className="w-full">
      <p className="mb-[5px] text-xs font-normal">PrivateKey</p>
      <div className="border-dark-gray flex flex-row items-center justify-between rounded-md border-[1px] bg-[#E9E9E9] p-[13px]">
        <p>{isSecrect ? '****************************' : '1234-1313-13254-3135-465431'}</p>
        {isSecrect ? (
          <Eyes onClick={handleOpenModal} />
        ) : (
          <div className="flex flex-row items-center">
            <Copy className="cursor-pointer" onClick={handleCopy} />
            <Eyes className="ml-[20px]" onClick={handleHidePrivateKey} />
          </div>
        )}
      </div>
    </div>
  );
};

export default PrivateKey;
