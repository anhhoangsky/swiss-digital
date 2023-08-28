import React, { useRef } from 'react';

import { Avatar } from '@/components/ui/avatar';
import { Camera } from '@/icons';
import type { FCC } from '@/types';

interface Props {
  onChange: (file: File | null) => void;
  file: File | null;
  initUrl?: string;
}

const AvatarImg: FCC<Props> = ({ onChange, file, initUrl }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleChangeImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target?.files?.[0] ?? null);
  };
  return (
    <>
      <div className="flex w-full justify-center">
        <div className="relative h-[170px] w-[170px]">
          <Avatar
            className="aspect-square h-full w-full overflow-visible"
            src={file ? URL.createObjectURL(file) : initUrl}
          />
          <input ref={inputRef} hidden accept="image/*" type="file" onChange={handleChangeImage} />
          <Camera className="absolute bottom-0 right-0 cursor-pointer" onClick={() => inputRef.current?.click()} />
        </div>
      </div>
    </>
  );
};

export default AvatarImg;
